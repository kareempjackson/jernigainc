"use client";

import { Box, Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { useRef, useState } from "react";
import { set, type StringInputProps, unset, useClient } from "sanity";
import { apiVersion, projectId } from "../env";

/** The Studio's own session token, to prove to the site who is uploading. */
function studioToken(configured?: string) {
  if (configured) return configured;
  try {
    const stored = localStorage.getItem(`__studio_auth_token_${projectId}`);
    return stored
      ? (JSON.parse(stored) as { token?: string }).token
      : undefined;
  } catch {
    return undefined;
  }
}

/** PUT with progress, which `fetch` cannot report for uploads. */
function send(url: string, file: File, onProgress: (done: number) => void) {
  const xhr = new XMLHttpRequest();
  const finished = new Promise<void>((resolve, reject) => {
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(e.loaded / e.total);
    };
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`Storage answered ${xhr.status}.`));
    xhr.onerror = () =>
      reject(
        new Error(
          "The upload could not reach storage. The bucket may not allow uploads from this address (CORS).",
        ),
      );
    xhr.onabort = () => reject(new Error("Upload cancelled."));
  });
  xhr.open("PUT", url);
  xhr.setRequestHeader("Content-Type", file.type);
  xhr.send(file);
  return { finished, cancel: () => xhr.abort() };
}

/**
 * The film field: choose a video and it is sent to Cloudflare R2, and the
 * field is filled with the film's address. The address can still be typed or
 * pasted by hand in the box underneath.
 */
export function R2VideoInput(props: StringInputProps) {
  const { value, onChange, readOnly } = props;
  const client = useClient({ apiVersion });
  const picker = useRef<HTMLInputElement>(null);
  const cancel = useRef<(() => void) | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    setProgress(0);
    try {
      const token = studioToken(client.config().token);
      const response = await fetch("/api/r2-upload", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: file.name,
          type: file.type,
          size: file.size,
        }),
      });
      const answer = (await response.json()) as {
        uploadUrl?: string;
        publicUrl?: string;
        error?: string;
      };
      if (!response.ok || !answer.uploadUrl || !answer.publicUrl) {
        throw new Error(answer.error ?? "The upload could not be started.");
      }
      const job = send(answer.uploadUrl, file, setProgress);
      cancel.current = job.cancel;
      await job.finished;
      onChange(set(answer.publicUrl));
    } catch (e) {
      setError(e instanceof Error ? e.message : "The upload failed.");
    } finally {
      cancel.current = null;
      setProgress(null);
      if (picker.current) picker.current.value = "";
    }
  }

  const busy = progress !== null;

  return (
    <Stack gap={3}>
      {value && (
        <Card radius={2} overflow="hidden" tone="transparent">
          <video
            key={value}
            src={value}
            controls
            preload="metadata"
            style={{ display: "block", width: "100%", maxHeight: 320 }}
          />
        </Card>
      )}

      <input
        ref={picker}
        type="file"
        accept="video/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
        }}
      />

      <Flex gap={2} align="center" wrap="wrap">
        <Button
          text={value ? "Replace film" : "Upload film"}
          tone="primary"
          disabled={readOnly || busy}
          onClick={() => picker.current?.click()}
        />
        {busy && (
          <Button
            text="Cancel"
            mode="ghost"
            onClick={() => cancel.current?.()}
          />
        )}
        {value && !busy && (
          <Button
            text="Remove"
            mode="ghost"
            tone="critical"
            disabled={readOnly}
            onClick={() => onChange(unset())}
          />
        )}
        {busy && (
          <Box flex={1}>
            <Text size={1} muted>
              Uploading… {Math.round((progress ?? 0) * 100)}%
            </Text>
          </Box>
        )}
      </Flex>

      {busy && (
        <Card
          radius={2}
          style={{ height: 4, background: "var(--card-border-color)" }}
        >
          <div
            style={{
              height: "100%",
              width: `${(progress ?? 0) * 100}%`,
              background: "var(--card-focus-ring-color)",
              transition: "width 200ms linear",
            }}
          />
        </Card>
      )}

      {error && (
        <Card padding={3} radius={2} tone="critical">
          <Text size={1}>{error}</Text>
        </Card>
      )}

      {/* The address itself, editable by hand */}
      {props.renderDefault(props)}
      <Text size={1} muted>
        Uploads go to Cloudflare R2. Removing a film here does not delete the
        file from storage.
      </Text>
    </Stack>
  );
}

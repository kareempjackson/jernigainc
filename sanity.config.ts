"use client";

/** Configuration for the Sanity Studio embedded at /studio. */
import { visionTool } from "@sanity/vision";
import { createElement } from "react";
import { defineConfig, type InputProps, type StringInputProps } from "sanity";
import { structureTool } from "sanity/structure";
import { R2VideoInput } from "./sanity/components/r2-video-input";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes, singletons } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

const singletonTypes = new Set<string>(singletons.map((s) => s.name));

export default defineConfig({
  name: "default",
  title: "Jernigan & Associates",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // One-off pages cannot be created a second time from "New document".
    templates: (templates) =>
      templates.filter((t) => !singletonTypes.has(t.schemaType)),
  },
  document: {
    // ...nor duplicated or deleted.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(
            (a) => a.action !== "duplicate" && a.action !== "delete",
          )
        : actions,
  },
  form: {
    components: {
      // Any field named `videoUrl` gets the upload-to-R2 control.
      input: (props: InputProps) =>
        props.schemaType.name === "string" && props.id.endsWith("videoUrl")
          ? createElement(R2VideoInput, props as StringInputProps)
          : props.renderDefault(props),
    },
  },
  plugins: [
    structureTool({ structure }),
    // Query playground, for trying GROQ against the dataset.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});

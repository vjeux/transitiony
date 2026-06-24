"use client";

import {useState} from "react";
import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Card} from "@astryxdesign/core/Card";
import {TextInput} from "@astryxdesign/core/TextInput";
import {TextArea} from "@astryxdesign/core/TextArea";
import {Selector} from "@astryxdesign/core/Selector";
import {FileInput} from "@astryxdesign/core/FileInput";
import {Tokenizer} from "@astryxdesign/core/Tokenizer";
import {RadioList, RadioListItem} from "@astryxdesign/core/RadioList";
import {CheckboxList, CheckboxListItem} from "@astryxdesign/core/CheckboxList";
import {Grid} from "@astryxdesign/core/Grid";
import {Divider} from "@astryxdesign/core/Divider";
import type {SearchSource, SearchableItem} from "@astryxdesign/core/Typeahead";

const categoryOptions = [
  "Wipe",
  "Fade",
  "Zoom",
  "Slide",
  "Glitch",
  "Particle",
  "Blur",
  "3D",
];

const durationOptions = ["0.25s", "0.5s", "0.75s", "1s", "1.5s", "2s", "3s"];

const resolutionOptions = [
  "HD (1920×1080)",
  "2K (2560×1440)",
  "4K (3840×2160)",
  "Any",
];

const frameRateOptions = ["24fps", "30fps", "60fps", "Any"];

const tagSource: SearchSource<SearchableItem> = {
  search: () => [],
  bootstrap: () => [],
};

export default function SubmitPage() {
  const [transitionFile, setTransitionFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");
  const [tags, setTags] = useState<SearchableItem[]>([]);
  const [resolution, setResolution] = useState("");
  const [frameRate, setFrameRate] = useState("");
  const [compatibleSoftware, setCompatibleSoftware] = useState<string[]>([]);
  const [license, setLicense] = useState("");
  const [price, setPrice] = useState("");

  return (
    <AppLayout activePage="submit">
      <VStack gap={2}>
        <Heading level={1}>Submit a Transition</Heading>
        <Text type="supporting">
          Share your video transition with the community. All submissions are
          reviewed within 48 hours.
        </Text>
      </VStack>

      <Card padding={6}>
        <VStack gap={6}>
          <VStack gap={4}>
            <Heading level={3}>Transition File</Heading>
            <FileInput
              label="Upload transition file"
              mode="dropzone"
              accept=".mogrt,.prproj,.aep,.drp"
              description="Accepted formats: .mogrt, .prproj, .aep, .drp — Max 500MB"
              value={transitionFile}
              onChange={(files) => setTransitionFile(files as File | null)}
            />
          </VStack>

          <VStack gap={4}>
            <Heading level={3}>Preview Video</Heading>
            <FileInput
              label="Upload preview video"
              mode="dropzone"
              accept="video/*"
              description="MP4 or WebM, 16:9 ratio recommended, max 50MB"
              value={previewFile}
              onChange={(files) => setPreviewFile(files as File | null)}
            />
          </VStack>

          <VStack gap={4}>
            <Heading level={3}>Basic Information</Heading>
            <TextInput
              label="Title"
              placeholder="Give your transition a descriptive name"
              isRequired
              value={title}
              onChange={setTitle}
            />
            <TextArea
              label="Description"
              placeholder="Describe your transition, how it works, and suggested use cases..."
              rows={4}
              maxLength={500}
              value={description}
              onChange={setDescription}
            />
            <Grid columns={2} gap={4}>
              <Selector
                label="Category"
                isRequired
                options={categoryOptions}
                value={category}
                onChange={setCategory}
              />
              <Selector
                label="Duration"
                options={durationOptions}
                value={duration}
                onChange={setDuration}
              />
            </Grid>
            <Tokenizer
              label="Tags"
              placeholder="Add tags..."
              description="Add up to 10 tags to help people find your transition"
              searchSource={tagSource}
              value={tags}
              onChange={(items) => setTags(items)}
              maxEntries={10}
              hasCreate
            />
          </VStack>

          <VStack gap={4}>
            <Heading level={3}>Technical Details</Heading>
            <Grid columns={2} gap={4}>
              <Selector
                label="Resolution"
                options={resolutionOptions}
                value={resolution}
                onChange={setResolution}
              />
              <Selector
                label="Frame Rate"
                options={frameRateOptions}
                value={frameRate}
                onChange={setFrameRate}
              />
            </Grid>
            <CheckboxList
              label="Compatible Software"
              value={compatibleSoftware}
              onChange={setCompatibleSoftware}
            >
              <CheckboxListItem label="After Effects" value="after-effects" />
              <CheckboxListItem label="Premiere Pro" value="premiere-pro" />
              <CheckboxListItem
                label="DaVinci Resolve"
                value="davinci-resolve"
              />
              <CheckboxListItem label="Final Cut Pro" value="final-cut-pro" />
              <CheckboxListItem label="Filmora" value="filmora" />
              <CheckboxListItem label="HitFilm" value="hitfilm" />
            </CheckboxList>
          </VStack>

          <VStack gap={4}>
            <Heading level={3}>License</Heading>
            <RadioList
              label="License type"
              value={license}
              onChange={setLicense}
            >
              <RadioListItem
                label="Free — Anyone can use for personal and commercial projects"
                value="free"
              />
              <RadioListItem
                label="Creative Commons — Free with attribution"
                value="creative-commons"
              />
              <RadioListItem
                label="Premium — Available for purchase"
                value="premium"
              />
            </RadioList>
            {license === "premium" && (
              <TextInput
                label="Price"
                placeholder="9.99"
                startIcon="$"
                value={price}
                onChange={setPrice}
              />
            )}
          </VStack>

          <Divider />

          <HStack gap={3} justify="end">
            <Button variant="secondary" label="Save as Draft" />
            <Button variant="primary" label="Submit for Review" />
          </HStack>
        </VStack>
      </Card>
    </AppLayout>
  );
}

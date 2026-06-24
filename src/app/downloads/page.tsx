"use client";

import {useState} from "react";
import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Grid} from "@astryxdesign/core/Grid";
import {Card} from "@astryxdesign/core/Card";
import {Table} from "@astryxdesign/core/Table";
import {TextInput} from "@astryxdesign/core/TextInput";
import {Badge} from "@astryxdesign/core/Badge";
import {Thumbnail} from "@astryxdesign/core/Thumbnail";
import {Pagination} from "@astryxdesign/core/Pagination";
import {Center} from "@astryxdesign/core/Center";
import {Timestamp} from "@astryxdesign/core/Timestamp";

type Download = {
  id: number;
  name: string;
  category: string;
  image: string;
  author: string;
  downloadedAt: number;
  size: string;
  license: "Free" | "Pro" | "Enterprise";
};

const downloads: Download[] = [
  {
    id: 1,
    name: "Cinematic Fade",
    category: "Fade",
    image: "https://placehold.co/80x80/16213e/0f3460?text=Fade",
    author: "FilmCraft",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 2,
    size: "24 MB",
    license: "Pro",
  },
  {
    id: 2,
    name: "Smooth Wipe Right",
    category: "Wipe",
    image: "https://placehold.co/80x80/1a1a2e/e94560?text=Wipe",
    author: "MotionStudio",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 24,
    size: "18 MB",
    license: "Free",
  },
  {
    id: 3,
    name: "Particle Dissolve",
    category: "Particle",
    image: "https://placehold.co/80x80/2d132c/ee4540?text=Particle",
    author: "NovaSpark",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 48,
    size: "56 MB",
    license: "Enterprise",
  },
  {
    id: 4,
    name: "Zoom Burst",
    category: "Zoom",
    image: "https://placehold.co/80x80/1b1a2e/e94560?text=Zoom",
    author: "VFXMaster",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 72,
    size: "32 MB",
    license: "Pro",
  },
  {
    id: 5,
    name: "Glitch Distortion",
    category: "Glitch",
    image: "https://placehold.co/80x80/0a0a23/4cc9f0?text=Glitch",
    author: "PixelHack",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 96,
    size: "41 MB",
    license: "Free",
  },
  {
    id: 6,
    name: "Ink Bleed",
    category: "Organic",
    image: "https://placehold.co/80x80/1a0a2e/9b59b6?text=Ink",
    author: "ArtMotion",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 120,
    size: "67 MB",
    license: "Pro",
  },
  {
    id: 7,
    name: "Light Leak Swipe",
    category: "Light",
    image: "https://placehold.co/80x80/2c1810/f39c12?text=Light",
    author: "LensFlare",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 168,
    size: "29 MB",
    license: "Free",
  },
  {
    id: 8,
    name: "3D Cube Rotate",
    category: "3D",
    image: "https://placehold.co/80x80/0d1b2a/1b998b?text=Cube",
    author: "DimensionX",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 200,
    size: "88 MB",
    license: "Enterprise",
  },
  {
    id: 9,
    name: "Color Splash Pop",
    category: "Color",
    image: "https://placehold.co/80x80/1a0a1a/e74c3c?text=Splash",
    author: "ChromaFX",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 240,
    size: "35 MB",
    license: "Pro",
  },
  {
    id: 10,
    name: "Whip Pan Blur",
    category: "Motion",
    image: "https://placehold.co/80x80/0a1628/3498db?text=Whip",
    author: "SpeedEdit",
    downloadedAt: Date.now() - 1000 * 60 * 60 * 336,
    size: "22 MB",
    license: "Free",
  },
];

const licenseVariant: Record<Download["license"], "info" | "positive" | "warning"> = {
  Free: "positive",
  Pro: "info",
  Enterprise: "warning",
};

const columns = [
  {
    header: "Transition",
    proportionalWidth: true as const,
    renderCell: (row: Download) => (
      <HStack gap={3} vAlign="center">
        <Thumbnail src={row.image} alt={row.name} />
        <VStack gap={0}>
          <Text type="label">{row.name}</Text>
          <Text type="supporting">{row.category}</Text>
        </VStack>
      </HStack>
    ),
  },
  {
    header: "Author",
    renderCell: (row: Download) => <Text>{row.author}</Text>,
  },
  {
    header: "Downloaded",
    renderCell: (row: Download) => <Timestamp value={row.downloadedAt} />,
  },
  {
    header: "Size",
    renderCell: (row: Download) => <Text>{row.size}</Text>,
  },
  {
    header: "License",
    renderCell: (row: Download) => (
      <Badge variant={licenseVariant[row.license]}>{row.license}</Badge>
    ),
  },
  {
    header: "Actions",
    renderCell: (_row: Download) => (
      <HStack gap={2}>
        <Button variant="ghost" size="sm" label="Re-download" />
      </HStack>
    ),
  },
];

export default function DownloadsPage() {
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);

  return (
    <AppLayout activePage="downloads">
      <VStack gap={6}>
        {/* Page Header */}
        <HStack justify="between" vAlign="center">
          <VStack gap={2}>
            <Heading level={1}>Download History</Heading>
            <Text type="supporting">Track your downloaded transitions</Text>
          </VStack>
          <HStack gap={2}>
            <TextInput
              label="Search"
              isLabelHidden
              placeholder="Search downloads..."
              startIcon="search"
              hasClear
              value={searchValue}
              onChange={setSearchValue}
            />
            <Button variant="secondary" label="Export CSV" />
          </HStack>
        </HStack>

        {/* Stats Row */}
        <Grid columns={{minWidth: 200}} gap={4}>
          <Card>
            <Center>
              <VStack hAlign="center" gap={1}>
                <Heading level={3}>47</Heading>
                <Text type="supporting">Total Downloads</Text>
              </VStack>
            </Center>
          </Card>
          <Card>
            <Center>
              <VStack hAlign="center" gap={1}>
                <Heading level={3}>1.2 GB</Heading>
                <Text type="supporting">Storage Used</Text>
              </VStack>
            </Center>
          </Card>
          <Card>
            <Center>
              <VStack hAlign="center" gap={1}>
                <Heading level={3}>12</Heading>
                <Text type="supporting">This Month</Text>
              </VStack>
            </Center>
          </Card>
        </Grid>

        {/* Downloads Table */}
        <Card padding={0}>
          <Table data={downloads} columns={columns} />
        </Card>

        {/* Pagination */}
        <Center>
          <Pagination
            page={page}
            totalPages={5}
            variant="pages"
            onChange={setPage}
          />
        </Center>
      </VStack>
    </AppLayout>
  );
}

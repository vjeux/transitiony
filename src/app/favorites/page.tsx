"use client";

import {useState} from "react";

const imgStyle = { width: "100%", height: "100%", objectFit: "cover" as const };
import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Grid} from "@astryxdesign/core/Grid";
import {ClickableCard} from "@astryxdesign/core/ClickableCard";
import {AspectRatio} from "@astryxdesign/core/AspectRatio";
import {Badge} from "@astryxdesign/core/Badge";
import {Overlay} from "@astryxdesign/core/Overlay";
import {TabList, Tab} from "@astryxdesign/core/TabList";
import {Selector} from "@astryxdesign/core/Selector";
import {Section} from "@astryxdesign/core/Section";
import {EmptyState} from "@astryxdesign/core/EmptyState";
import {Icon} from "@astryxdesign/core/Icon";

const imgStyle2 = imgStyle;

const sortOptions = [
  {label: "Date Added", value: "date"},
  {label: "Name", value: "name"},
  {label: "Most Downloaded", value: "downloaded"},
];

const favorites = [
  {
    id: 1,
    title: "Cinematic Fade",
    description: "Elegant cross-dissolve with subtle light bloom effect for dramatic scene changes.",
    category: "Fade",
    author: "FilmCraft",
    likes: "5.1k",
    premium: true,
    image: "https://placehold.co/520x293/16213e/0f3460?text=Cinematic+Fade",
  },
  {
    id: 2,
    title: "Smooth Wipe Right",
    description: "A clean horizontal wipe that sweeps from left to right with a soft edge.",
    category: "Wipe",
    author: "MotionStudio",
    likes: "3.2k",
    premium: false,
    image: "https://placehold.co/520x293/1a1a2e/e94560?text=Wipe+Right",
  },
  {
    id: 3,
    title: "Particle Dissolve",
    description: "Scene breaks into thousands of particles that reform into the next shot.",
    category: "Particle",
    author: "NovaSpark",
    likes: "7.3k",
    premium: true,
    image: "https://placehold.co/520x293/2d132c/ee4540?text=Particle+FX",
  },
  {
    id: 4,
    title: "Zoom Burst",
    description: "Dynamic zoom transition with radial blur creating an energetic punch-in effect.",
    category: "Zoom",
    author: "VFXMaster",
    likes: "2.7k",
    premium: false,
    image: "https://placehold.co/520x293/1b1a2e/e94560?text=Zoom+Burst",
  },
  {
    id: 5,
    title: "Glitch Distortion",
    description: "RGB split with digital noise artifacts for a cyberpunk-inspired transition.",
    category: "Glitch",
    author: "PixelHack",
    likes: "4.8k",
    premium: true,
    image: "https://placehold.co/520x293/0d0d0d/39ff14?text=Glitch+FX",
  },
  {
    id: 6,
    title: "Light Leak Fade",
    description: "Warm analog light leak overlay that fades between two clips naturally.",
    category: "Fade",
    author: "RetroLens",
    likes: "3.5k",
    premium: false,
    image: "https://placehold.co/520x293/3d1c02/ffb347?text=Light+Leak",
  },
  {
    id: 7,
    title: "3D Cube Rotate",
    description: "Scenes mapped onto a 3D cube that rotates to reveal the next shot with realistic lighting.",
    category: "3D",
    author: "DimensionX",
    likes: "3.9k",
    premium: true,
    image: "https://placehold.co/520x293/1a1a2e/e8d21d?text=3D+Cube",
  },
  {
    id: 8,
    title: "Slide Push",
    description: "Simple push transition that slides the current scene away to reveal the next.",
    category: "Slide",
    author: "CleanCuts",
    likes: "1.9k",
    premium: false,
    image: "https://placehold.co/520x293/1a1a3e/4a90d9?text=Slide+Push",
  },
];

export default function FavoritesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  return (
    <AppLayout activePage="favorites">
      <VStack gap={6}>
        {/* Page Header */}
        <HStack justify="between" vAlign="center">
          <VStack gap={2}>
            <Heading level={1}>My Favorites</Heading>
            <Text type="supporting">24 transitions saved</Text>
          </VStack>
          <HStack gap={2}>
            <Selector
              label="Sort by"
              isLabelHidden
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
            />
            <Button variant="secondary" label="Manage" />
          </HStack>
        </HStack>

        {/* Tabs */}
        <TabList value={activeTab} onChange={setActiveTab}>
          <Tab value="all" endContent={<Badge>24</Badge>}>
            All
          </Tab>
          <Tab value="free" endContent={<Badge>18</Badge>}>
            Free
          </Tab>
          <Tab value="premium" endContent={<Badge>6</Badge>}>
            Premium
          </Tab>
        </TabList>

        {/* Favorites Grid */}
        <Grid columns={{minWidth: 260}} gap={4}>
          {favorites.map((t) => (
            <ClickableCard key={t.id} href={`/transitions/${t.id}`}>
              <Overlay
                showOn="hover"
                content={
                  <HStack gap={2}>
                    <Button variant="secondary">Preview</Button>
                    <Button variant="primary">Download</Button>
                  </HStack>
                }
              >
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={t.image}
                    alt={t.title}
                    style={imgStyle}
                  />
                </AspectRatio>
              </Overlay>
              <VStack gap={2} padding={4}>
                <HStack justify="between" vAlign="center">
                  <Heading level={4}>{t.title}</Heading>
                  <Badge>{t.category}</Badge>
                </HStack>
                <Text type="supporting" maxLines={1}>
                  {t.description}
                </Text>
                <HStack justify="between" vAlign="center">
                  <Text type="supporting">by @{t.author}</Text>
                  <HStack gap={1} vAlign="center">
                    <Icon icon="heart" />
                    <Text type="supporting">{t.likes}</Text>
                  </HStack>
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>

        {/* Empty State */}
        <Section variant="muted" padding={6}>
          <EmptyState
            title="Looking for more?"
            description="Browse our catalog to discover new transitions to add to your favorites"
            actions={
              <Button variant="primary" label="Browse Transitions" />
            }
          />
        </Section>
      </VStack>
    </AppLayout>
  );
}

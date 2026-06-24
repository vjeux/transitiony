"use client";

import {useState} from "react";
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
import {Pagination} from "@astryxdesign/core/Pagination";
import {Center} from "@astryxdesign/core/Center";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import {Icon} from "@astryxdesign/core/Icon";

const imgStyle = { width: "100%", height: "100%", objectFit: "cover" as const };

const categories = ["All", "Wipe", "Fade", "Zoom", "Slide", "Glitch", "Particle", "Blur", "3D"];

const sortOptions = [
  {label: "Most Popular", value: "popular"},
  {label: "Newest", value: "newest"},
  {label: "Most Downloaded", value: "downloaded"},
  {label: "Highest Rated", value: "rated"},
];

const transitions = [
  {
    id: 1,
    title: "Smooth Wipe Right",
    description: "A clean horizontal wipe that sweeps from left to right with a soft edge.",
    category: "Wipe",
    author: "MotionStudio",
    downloads: "12.4k",
    likes: "3.2k",
    duration: "0.8s",
    premium: false,
    image: "https://placehold.co/520x293/1a1a2e/e94560?text=Wipe+Right",
  },
  {
    id: 2,
    title: "Cinematic Fade",
    description: "Elegant cross-dissolve with subtle light bloom effect for dramatic scene changes.",
    category: "Fade",
    author: "FilmCraft",
    downloads: "18.7k",
    likes: "5.1k",
    duration: "1.2s",
    premium: true,
    image: "https://placehold.co/520x293/16213e/0f3460?text=Cinematic+Fade",
  },
  {
    id: 3,
    title: "Zoom Burst",
    description: "Dynamic zoom transition with radial blur creating an energetic punch-in effect.",
    category: "Zoom",
    author: "VFXMaster",
    downloads: "9.8k",
    likes: "2.7k",
    duration: "0.6s",
    premium: false,
    image: "https://placehold.co/520x293/1b1a2e/e94560?text=Zoom+Burst",
  },
  {
    id: 4,
    title: "Glitch Distortion",
    description: "RGB split with digital noise artifacts for a cyberpunk-inspired transition.",
    category: "Glitch",
    author: "PixelHack",
    downloads: "15.2k",
    likes: "4.8k",
    duration: "0.5s",
    premium: true,
    image: "https://placehold.co/520x293/0d0d0d/39ff14?text=Glitch+FX",
  },
  {
    id: 5,
    title: "Particle Dissolve",
    description: "Scene breaks into thousands of particles that reform into the next shot.",
    category: "Particle",
    author: "NovaSpark",
    downloads: "22.1k",
    likes: "7.3k",
    duration: "1.5s",
    premium: true,
    image: "https://placehold.co/520x293/2d132c/ee4540?text=Particle+FX",
  },
  {
    id: 6,
    title: "Slide Push",
    description: "Simple push transition that slides the current scene away to reveal the next.",
    category: "Slide",
    author: "CleanCuts",
    downloads: "8.3k",
    likes: "1.9k",
    duration: "0.7s",
    premium: false,
    image: "https://placehold.co/520x293/1a1a3e/4a90d9?text=Slide+Push",
  },
  {
    id: 7,
    title: "Gaussian Blur Out",
    description: "Progressive blur that smoothly defocuses the scene into the next clip.",
    category: "Blur",
    author: "SoftFocus",
    downloads: "6.5k",
    likes: "1.4k",
    duration: "1.0s",
    premium: false,
    image: "https://placehold.co/520x293/2c2c54/aaabb8?text=Blur+Out",
  },
  {
    id: 8,
    title: "3D Cube Rotate",
    description: "Scenes mapped onto a 3D cube that rotates to reveal the next shot with realistic lighting.",
    category: "3D",
    author: "DimensionX",
    downloads: "11.6k",
    likes: "3.9k",
    duration: "1.0s",
    premium: true,
    image: "https://placehold.co/520x293/1a1a2e/e8d21d?text=3D+Cube",
  },
  {
    id: 9,
    title: "Ink Splash Wipe",
    description: "Organic ink splatter that spreads across the frame to transition between scenes.",
    category: "Wipe",
    author: "ArtisticFX",
    downloads: "14.0k",
    likes: "4.2k",
    duration: "0.9s",
    premium: false,
    image: "https://placehold.co/520x293/2d2d2d/f5f5f5?text=Ink+Splash",
  },
  {
    id: 10,
    title: "Light Leak Fade",
    description: "Warm analog light leak overlay that fades between two clips naturally.",
    category: "Fade",
    author: "RetroLens",
    downloads: "10.9k",
    likes: "3.5k",
    duration: "1.3s",
    premium: false,
    image: "https://placehold.co/520x293/3d1c02/ffb347?text=Light+Leak",
  },
  {
    id: 11,
    title: "Pixel Sort Glitch",
    description: "Datamosh-inspired pixel sorting effect with vertical and horizontal variations.",
    category: "Glitch",
    author: "PixelHack",
    downloads: "7.8k",
    likes: "2.1k",
    duration: "0.4s",
    premium: false,
    image: "https://placehold.co/520x293/0d0d0d/ff00ff?text=Pixel+Sort",
  },
  {
    id: 12,
    title: "3D Page Flip",
    description: "Realistic page-turn animation with shadow and perspective for editorial-style edits.",
    category: "3D",
    author: "DimensionX",
    downloads: "5.4k",
    likes: "1.8k",
    duration: "0.8s",
    premium: true,
    image: "https://placehold.co/520x293/1e1e3f/c0c0ff?text=Page+Flip",
  },
];

export default function BrowsePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popular");
  const [page, setPage] = useState(1);

  return (
    <AppLayout activePage="browse">
      <VStack gap={6}>
        {/* Page Header */}
        <HStack gap={4} justify="between" vAlign="start">
          <VStack>
            <Heading level={1}>Browse Transitions</Heading>
            <Text type="supporting">
              Explore our library of 12,400+ video transitions
            </Text>
          </VStack>
          <HStack gap={2}>
            <SegmentedControl
              value={viewMode}
              onChange={setViewMode}
            >
              <SegmentedControlItem value="grid">
                <Icon icon="grid" />
              </SegmentedControlItem>
              <SegmentedControlItem value="list">
                <Icon icon="list" />
              </SegmentedControlItem>
            </SegmentedControl>
            <Button variant="secondary">Filters</Button>
          </HStack>
        </HStack>

        {/* Filter Bar */}
        <HStack gap={3} wrap="wrap">
          <TabList
            value={activeCategory}
            onChange={setActiveCategory}
          >
            {categories.map((cat) => (
              <Tab key={cat} value={cat}>
                {cat}
              </Tab>
            ))}
          </TabList>
        </HStack>

        {/* Sort and Results */}
        <HStack justify="between" vAlign="center">
          <Text type="supporting">Showing 248 transitions</Text>
          <Selector
            label="Sort by"
            isLabelHidden
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </HStack>

        {/* Transition Grid */}
        <Grid columns={{minWidth: 260}} gap={4}>
          {transitions.map((t) => (
            <ClickableCard key={t.id} href={`/transitions/${t.id}`}>
              <Overlay
                showOn="hover"
                content={
                  <HStack gap={2}>
                    <Button variant="secondary">Preview</Button>
                    <Button>Download</Button>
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
                  {t.premium && (
                    <Badge variant="purple">Premium</Badge>
                  )}
                </HStack>
                <Text type="supporting" maxLines={2}>
                  {t.description}
                </Text>
                <HStack gap={3} vAlign="center">
                  <Badge>{t.category}</Badge>
                  <Text type="supporting">{t.author}</Text>
                </HStack>
                <HStack justify="between" vAlign="center">
                  <HStack gap={3}>
                    <Text type="supporting">{t.downloads} downloads</Text>
                    <Text type="supporting">{t.likes} likes</Text>
                  </HStack>
                  <Text type="supporting">{t.duration}</Text>
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>

        {/* Pagination */}
        <Center>
          <Pagination
            page={page}
            totalPages={21}
            variant="pages"
            onChange={setPage}
          />
        </Center>
      </VStack>
    </AppLayout>
  );
}

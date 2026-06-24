"use client";

import {useState} from "react";
import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Grid} from "@astryxdesign/core/Grid";
import {Card} from "@astryxdesign/core/Card";
import {ClickableCard} from "@astryxdesign/core/ClickableCard";
import {AspectRatio} from "@astryxdesign/core/AspectRatio";
import {Badge} from "@astryxdesign/core/Badge";
import {TabList, Tab} from "@astryxdesign/core/TabList";
import {Section} from "@astryxdesign/core/Section";
import {Center} from "@astryxdesign/core/Center";

const collections = [
  {
    title: "Trending This Week",
    count: 32,
    curator: "@trending_bot",
    downloads: "12.4k",
    description:
      "The most popular transitions right now, based on downloads and community votes.",
    image: "https://placeholder.co/640x360/1a1a2e/e94560?text=Trending",
  },
  {
    title: "Best for Music Videos",
    count: 18,
    curator: "@beatmaker",
    downloads: "8.7k",
    description:
      "Beat-synced transitions perfect for music videos, lyric videos, and concert edits.",
    image: "https://placeholder.co/640x360/16213e/0f3460?text=Music+Videos",
  },
  {
    title: "Cinematic Pack",
    count: 24,
    curator: "@filmcraft",
    downloads: "15.2k",
    description:
      "Film-quality transitions inspired by Hollywood editing techniques and color grading.",
    image: "https://placeholder.co/640x360/2d3436/636e72?text=Cinematic",
  },
  {
    title: "Glitch & Distortion",
    count: 15,
    curator: "@digitalchaos",
    downloads: "6.1k",
    description:
      "Digital glitch effects, RGB splits, and distortion transitions for edgy content.",
    image: "https://placeholder.co/640x360/0d0d0d/39ff14?text=Glitch",
  },
  {
    title: "Smooth & Clean",
    count: 28,
    curator: "@minimalist",
    downloads: "22.8k",
    description:
      "Elegant, minimal transitions that keep the focus on your content without distraction.",
    image: "https://placeholder.co/640x360/f5f5f5/333333?text=Smooth",
  },
  {
    title: "Epic Reveals",
    count: 20,
    curator: "@vfxmaster",
    downloads: "9.5k",
    description:
      "Dramatic reveal transitions for intros, title cards, and high-impact moments.",
    image: "https://placeholder.co/640x360/1b1b2f/e43f5a?text=Epic+Reveals",
  },
];

export default function CollectionsPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <AppLayout activePage="collections">
      <VStack gap={8}>
        {/* Page Header */}
        <VStack gap={2}>
          <Heading level={1}>Collections</Heading>
          <Text type="supporting">
            Curated packs of video transitions for every project
          </Text>
        </VStack>

        {/* Featured Collection */}
        <Card padding={0}>
          <Grid columns={2} gap={0}>
            <AspectRatio ratio={16 / 9}>
              <img
                src="https://placeholder.co/800x450/6c5ce7/ffffff?text=Editor%27s+Choice"
                alt="Editor's Choice — Best of 2025"
              />
            </AspectRatio>
            <VStack gap={4} padding={6}>
              <Badge variant="info">Featured</Badge>
              <Heading level={2}>Editor's Choice — Best of 2025</Heading>
              <Text>
                Hand-picked transitions that represent the best quality and
                creativity our community has to offer. Updated monthly.
              </Text>
              <HStack gap={4}>
                <Text type="supporting">48 transitions</Text>
                <Text type="supporting">Free & Premium</Text>
              </HStack>
              <Button variant="primary" label="View Collection" />
            </VStack>
          </Grid>
        </Card>

        {/* Collection Categories */}
        <TabList
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          <Tab id="all">All</Tab>
          <Tab id="free">Free</Tab>
          <Tab id="premium">Premium</Tab>
          <Tab id="staff-picks">Staff Picks</Tab>
          <Tab id="community">Community</Tab>
        </TabList>

        {/* Collection Grid */}
        <Grid columns={{minWidth: 320}} gap={4}>
          {collections.map((collection) => (
            <ClickableCard key={collection.title} padding={0}>
              <AspectRatio ratio={16 / 9}>
                <img
                  src={collection.image}
                  alt={collection.title}
                />
              </AspectRatio>
              <VStack gap={2} padding={4}>
                <HStack justify="between">
                  <Heading level={3}>{collection.title}</Heading>
                  <Badge>{collection.count} items</Badge>
                </HStack>
                <Text type="supporting" maxLines={2}>
                  {collection.description}
                </Text>
                <HStack gap={4}>
                  <HStack gap={1}>
                    <Text type="supporting">by {collection.curator}</Text>
                  </HStack>
                  <HStack gap={1}>
                    <Text type="supporting">{collection.downloads} downloads</Text>
                  </HStack>
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>

        {/* Create Your Own */}
        <Section variant="muted" padding={6}>
          <Center>
            <VStack gap={3} hAlign="center">
              <Heading level={3}>Create Your Own Collection</Heading>
              <Text type="supporting">
                Sign in to curate and share your favorite transitions
              </Text>
              <Button variant="secondary" label="Sign In to Create" />
            </VStack>
          </Center>
        </Section>
      </VStack>
    </AppLayout>
  );
}

"use client";

import {useState} from "react";

const imgStyle = { width: "100%", height: "100%", objectFit: "cover" as const };
import AppLayout from "@/components/AppLayout";
import {VStack, HStack, StackItem} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Grid} from "@astryxdesign/core/Grid";
import {ClickableCard} from "@astryxdesign/core/ClickableCard";
import {AspectRatio} from "@astryxdesign/core/AspectRatio";
import {Badge} from "@astryxdesign/core/Badge";
import {Avatar} from "@astryxdesign/core/Avatar";
import {TabList, Tab} from "@astryxdesign/core/TabList";
import {Section} from "@astryxdesign/core/Section";
import {Divider} from "@astryxdesign/core/Divider";

const imgStyle2 = imgStyle;

const uploads = [
  {
    id: 1,
    title: "Cinematic Wipe Left",
    category: "Wipe",
    downloads: "4.2k",
    likes: "1.1k",
    uploaded: "Uploaded 2 weeks ago",
    image: "https://placehold.co/520x293/1a1a2e/e94560?text=Wipe+Left",
  },
  {
    id: 2,
    title: "Dreamy Cross Fade",
    category: "Fade",
    downloads: "8.9k",
    likes: "3.4k",
    uploaded: "Uploaded 3 weeks ago",
    image: "https://placehold.co/520x293/16213e/0f3460?text=Dreamy+Fade",
  },
  {
    id: 3,
    title: "Hyper Zoom In",
    category: "Zoom",
    downloads: "12.1k",
    likes: "5.7k",
    uploaded: "Uploaded 1 month ago",
    image: "https://placehold.co/520x293/1b1a2e/e94560?text=Hyper+Zoom",
  },
  {
    id: 4,
    title: "RGB Glitch Split",
    category: "Glitch",
    downloads: "6.3k",
    likes: "2.0k",
    uploaded: "Uploaded 1 month ago",
    image: "https://placehold.co/520x293/0d0d0d/39ff14?text=RGB+Glitch",
  },
  {
    id: 5,
    title: "Particle Swarm",
    category: "Particle",
    downloads: "15.8k",
    likes: "6.2k",
    uploaded: "Uploaded 2 months ago",
    image: "https://placehold.co/520x293/2d132c/ee4540?text=Particle+Swarm",
  },
  {
    id: 6,
    title: "Slide Reveal Down",
    category: "Slide",
    downloads: "3.7k",
    likes: "980",
    uploaded: "Uploaded 2 months ago",
    image: "https://placehold.co/520x293/1a1a3e/4a90d9?text=Slide+Down",
  },
  {
    id: 7,
    title: "Radial Blur Spin",
    category: "Blur",
    downloads: "9.4k",
    likes: "3.1k",
    uploaded: "Uploaded 3 months ago",
    image: "https://placehold.co/520x293/2c2c54/aaabb8?text=Radial+Blur",
  },
  {
    id: 8,
    title: "3D Cube Flip",
    category: "3D",
    downloads: "11.0k",
    likes: "4.5k",
    uploaded: "Uploaded 3 months ago",
    image: "https://placehold.co/520x293/1a1a2e/e8d21d?text=3D+Cube+Flip",
  },
];

const collections = [
  {
    id: 1,
    title: "Cinematic Essentials",
    count: 24,
    description: "A curated pack of film-grade transitions for dramatic storytelling.",
    image: "https://placehold.co/600x338/1a1a2e/e94560?text=Cinematic+Essentials",
  },
  {
    id: 2,
    title: "Social Media Quick Cuts",
    count: 18,
    description: "Fast, punchy transitions optimized for vertical and short-form video.",
    image: "https://placehold.co/600x338/16213e/4a90d9?text=Quick+Cuts",
  },
  {
    id: 3,
    title: "Glitch & Distortion Pack",
    count: 31,
    description: "Digital artifacts, RGB splits, and datamosh effects for edgy edits.",
    image: "https://placehold.co/600x338/0d0d0d/39ff14?text=Glitch+Pack",
  },
];

const favorites = [
  {
    id: 1,
    title: "Aurora Light Leak",
    category: "Fade",
    downloads: "22.3k",
    likes: "8.1k",
    uploaded: "Uploaded 1 week ago",
    image: "https://placehold.co/520x293/3d1c02/ffb347?text=Aurora+Leak",
  },
  {
    id: 2,
    title: "Ink Drop Reveal",
    category: "Wipe",
    downloads: "14.7k",
    likes: "5.5k",
    uploaded: "Uploaded 3 weeks ago",
    image: "https://placehold.co/520x293/2d2d2d/f5f5f5?text=Ink+Drop",
  },
  {
    id: 3,
    title: "VHS Rewind",
    category: "Glitch",
    downloads: "19.0k",
    likes: "7.2k",
    uploaded: "Uploaded 1 month ago",
    image: "https://placehold.co/520x293/0d0d0d/ff00ff?text=VHS+Rewind",
  },
  {
    id: 4,
    title: "Spiral Zoom Out",
    category: "Zoom",
    downloads: "7.6k",
    likes: "2.3k",
    uploaded: "Uploaded 2 months ago",
    image: "https://placehold.co/520x293/1b1a2e/c0c0ff?text=Spiral+Zoom",
  },
  {
    id: 5,
    title: "3D Sphere Morph",
    category: "3D",
    downloads: "10.2k",
    likes: "4.0k",
    uploaded: "Uploaded 2 months ago",
    image: "https://placehold.co/520x293/1e1e3f/e8d21d?text=Sphere+Morph",
  },
  {
    id: 6,
    title: "Smoke Wipe",
    category: "Particle",
    downloads: "13.5k",
    likes: "5.9k",
    uploaded: "Uploaded 3 months ago",
    image: "https://placehold.co/520x293/2d132c/ee4540?text=Smoke+Wipe",
  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("uploads");

  return (
    <AppLayout>
      <VStack gap={6}>
        {/* Profile Header */}
        <Section variant="muted" padding={6}>
          <HStack gap={6} vAlign="center">
            <Avatar
              size="lg"
              name="Motion Craft"
              src="https://placehold.co/128x128/1a1a2e/e94560?text=MC"
            />
            <VStack gap={2}>
              <HStack gap={2}>
                <Heading level={1}>Motion Craft</Heading>
                <Badge variant="info">Pro Creator</Badge>
              </HStack>
              <Text type="supporting">
                @motioncraft &bull; Joined March 2023
              </Text>
              <Text>
                Award-winning motion designer creating professional transitions
                and effects for filmmakers and content creators worldwide.
              </Text>
            </VStack>
            <StackItem size="fill" />
            <VStack gap={2} hAlign="end">
              <Button variant="secondary" label="Follow" />
              <HStack gap={4}>
                <VStack hAlign="center">
                  <Heading level={3}>142</Heading>
                  <Text type="supporting">Uploads</Text>
                </VStack>
                <VStack hAlign="center">
                  <Heading level={3}>8.2K</Heading>
                  <Text type="supporting">Followers</Text>
                </VStack>
                <VStack hAlign="center">
                  <Heading level={3}>284K</Heading>
                  <Text type="supporting">Downloads</Text>
                </VStack>
              </HStack>
            </VStack>
          </HStack>
        </Section>

        <Divider />

        {/* Content Tabs */}
        <TabList value={activeTab} onChange={setActiveTab}>
          <Tab value="uploads">Uploads</Tab>
          <Tab value="collections">Collections</Tab>
          <Tab value="favorites">Favorites</Tab>
        </TabList>

        {/* Uploads Grid */}
        {activeTab === "uploads" && (
          <Grid columns={{minWidth: 260}} gap={4}>
            {uploads.map((t) => (
              <ClickableCard key={t.id} href={`/transitions/${t.id}`}>
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={t.image}
                    alt={t.title}
                    style={imgStyle}
                  />
                </AspectRatio>
                <VStack gap={2} padding={4}>
                  <HStack justify="between" vAlign="center">
                    <Heading level={4}>{t.title}</Heading>
                    <Badge>{t.category}</Badge>
                  </HStack>
                  <HStack gap={3}>
                    <Text type="supporting">{t.downloads} downloads</Text>
                    <Text type="supporting">{t.likes} likes</Text>
                  </HStack>
                  <Text type="supporting">{t.uploaded}</Text>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        )}

        {/* Collections Grid */}
        {activeTab === "collections" && (
          <Grid columns={{minWidth: 300}} gap={4}>
            {collections.map((c) => (
              <ClickableCard key={c.id} href={`/collections/${c.id}`}>
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={c.image}
                    alt={c.title}
                    style={imgStyle}
                  />
                </AspectRatio>
                <VStack gap={2} padding={4}>
                  <Heading level={4}>{c.title}</Heading>
                  <Text type="supporting">{c.count} transitions</Text>
                  <Text type="supporting">{c.description}</Text>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        )}

        {/* Favorites Grid */}
        {activeTab === "favorites" && (
          <Grid columns={{minWidth: 260}} gap={4}>
            {favorites.map((t) => (
              <ClickableCard key={t.id} href={`/transitions/${t.id}`}>
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={t.image}
                    alt={t.title}
                    style={imgStyle}
                  />
                </AspectRatio>
                <VStack gap={2} padding={4}>
                  <HStack justify="between" vAlign="center">
                    <Heading level={4}>{t.title}</Heading>
                    <Badge>{t.category}</Badge>
                  </HStack>
                  <HStack gap={3}>
                    <Text type="supporting">{t.downloads} downloads</Text>
                    <Text type="supporting">{t.likes} likes</Text>
                  </HStack>
                  <Text type="supporting">{t.uploaded}</Text>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        )}
      </VStack>
    </AppLayout>
  );
}

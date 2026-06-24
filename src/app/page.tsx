"use client";

import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Grid} from "@astryxdesign/core/Grid";
import {ClickableCard} from "@astryxdesign/core/ClickableCard";
import {AspectRatio} from "@astryxdesign/core/AspectRatio";
import {Badge} from "@astryxdesign/core/Badge";
import {Center} from "@astryxdesign/core/Center";
import {Section} from "@astryxdesign/core/Section";
import {Icon} from "@astryxdesign/core/Icon";

const featuredCollections = [
  {
    id: 1,
    title: "Cinematic Pack",
    description: "42 premium film-inspired transitions",
    image: "https://placehold.co/560x315/1a1a2e/e0e0e0?text=Cinematic+Pack",
    href: "/collections/cinematic",
  },
  {
    id: 2,
    title: "Glitch Essentials",
    description: "28 digital glitch effects for modern edits",
    image: "https://placehold.co/560x315/16213e/e0e0e0?text=Glitch+Essentials",
    href: "/collections/glitch-essentials",
  },
  {
    id: 3,
    title: "Smooth & Clean",
    description: "35 minimalist transitions for corporate videos",
    image: "https://placehold.co/560x315/0f3460/e0e0e0?text=Smooth+%26+Clean",
    href: "/collections/smooth-clean",
  },
  {
    id: 4,
    title: "Particle Universe",
    description: "50 particle-based transitions and effects",
    image: "https://placehold.co/560x315/533483/e0e0e0?text=Particle+Universe",
    href: "/collections/particle-universe",
  },
];

const trendingTransitions = [
  {
    id: 1,
    title: "Ink Bleed",
    category: "Wipe",
    author: "motioncraft",
    downloads: 8420,
    likes: 342,
    image: "https://placehold.co/480x270/2c3e50/e0e0e0?text=Ink+Bleed",
    href: "/transitions/ink-bleed",
  },
  {
    id: 2,
    title: "RGB Split",
    category: "Glitch",
    author: "pixelwizard",
    downloads: 7150,
    likes: 289,
    image: "https://placehold.co/480x270/8e44ad/e0e0e0?text=RGB+Split",
    href: "/transitions/rgb-split",
  },
  {
    id: 3,
    title: "Zoom Blur",
    category: "Zoom",
    author: "editpro",
    downloads: 6890,
    likes: 267,
    image: "https://placehold.co/480x270/2980b9/e0e0e0?text=Zoom+Blur",
    href: "/transitions/zoom-blur",
  },
  {
    id: 4,
    title: "Film Burn",
    category: "Fade",
    author: "retrovisuals",
    downloads: 6230,
    likes: 251,
    image: "https://placehold.co/480x270/d35400/e0e0e0?text=Film+Burn",
    href: "/transitions/film-burn",
  },
  {
    id: 5,
    title: "Cube Rotate",
    category: "3D",
    author: "3dmotion",
    downloads: 5810,
    likes: 198,
    image: "https://placehold.co/480x270/1abc9c/e0e0e0?text=Cube+Rotate",
    href: "/transitions/cube-rotate",
  },
  {
    id: 6,
    title: "Light Leak",
    category: "Fade",
    author: "sunflarestu",
    downloads: 5440,
    likes: 215,
    image: "https://placehold.co/480x270/e74c3c/e0e0e0?text=Light+Leak",
    href: "/transitions/light-leak",
  },
  {
    id: 7,
    title: "Slide Push",
    category: "Slide",
    author: "cleancuts",
    downloads: 4920,
    likes: 176,
    image: "https://placehold.co/480x270/27ae60/e0e0e0?text=Slide+Push",
    href: "/transitions/slide-push",
  },
  {
    id: 8,
    title: "Dust Particles",
    category: "Particle",
    author: "vfxmaster",
    downloads: 4670,
    likes: 203,
    image: "https://placehold.co/480x270/f39c12/e0e0e0?text=Dust+Particles",
    href: "/transitions/dust-particles",
  },
];

const categories = [
  {id: 1, name: "Wipe", icon: "arrowRight" as const, href: "/wipe"},
  {id: 2, name: "Fade", icon: "eye" as const, href: "/fade"},
  {id: 3, name: "Zoom", icon: "search" as const, href: "/zoom"},
  {id: 4, name: "Slide", icon: "chevronRight" as const, href: "/slide"},
  {id: 5, name: "Glitch", icon: "warning" as const, href: "/glitch"},
  {id: 6, name: "Particle", icon: "star" as const, href: "/particle"},
  {id: 7, name: "Blur", icon: "circle" as const, href: "/blur"},
  {id: 8, name: "3D", icon: "cube" as const, href: "/3d"},
];

const stats = [
  {value: "12,400+", label: "Transitions"},
  {value: "2,800+", label: "Creators"},
  {value: "1.2M+", label: "Downloads"},
  {value: "4.8", label: "Average Rating"},
];

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`;
  }
  return num.toString();
}

export default function HomePage() {
  return (
    <AppLayout activePage="home">
      {/* Hero Section */}
      <Section variant="muted" padding={8}>
        <Center>
          <VStack gap={4} hAlign="center">
            <Heading level={1}>Discover &amp; Download Video Transitions</Heading>
            <Text type="large">
              Browse thousands of professional video transitions created by the
              community. Free and premium packs for every editing software.
            </Text>
            <HStack gap={3}>
              <Button variant="primary" label="Browse All" href="/browse" />
              <Button
                variant="secondary"
                label="Submit Your Own"
                href="/submit"
              />
            </HStack>
          </VStack>
        </Center>
      </Section>

      {/* Featured Collections */}
      <VStack gap={6}>
        <HStack justify="between" vAlign="center">
          <Heading level={2}>Featured Collections</Heading>
          <Button variant="ghost" label="View All" href="/collections" />
        </HStack>
        <Grid columns={{minWidth: 280}} gap={4}>
          {featuredCollections.map((collection) => (
            <ClickableCard key={collection.id} href={collection.href}>
              <AspectRatio ratio={16 / 9}>
                <img
                  src={collection.image}
                  alt={collection.title}
                  width="100%"
                  height="100%"
                />
              </AspectRatio>
              <VStack gap={1} padding={3}>
                <Heading level={3}>{collection.title}</Heading>
                <Text type="supporting">{collection.description}</Text>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>

      {/* Trending Transitions */}
      <VStack gap={6}>
        <HStack justify="between" vAlign="center">
          <Heading level={2}>Trending This Week</Heading>
          <Button variant="ghost" label="See All" href="/trending" />
        </HStack>
        <Grid columns={{minWidth: 240}} gap={4}>
          {trendingTransitions.map((transition) => (
            <ClickableCard key={transition.id} href={transition.href}>
              <AspectRatio ratio={16 / 9}>
                <img
                  src={transition.image}
                  alt={transition.title}
                  width="100%"
                  height="100%"
                />
              </AspectRatio>
              <VStack gap={2} padding={3}>
                <Heading level={4}>{transition.title}</Heading>
                <HStack gap={2} vAlign="center">
                  <Badge>{transition.category}</Badge>
                  <Text type="supporting">{transition.author}</Text>
                </HStack>
                <HStack gap={4} vAlign="center">
                  <HStack gap={1} vAlign="center">
                    <Icon icon="download" size="small" />
                    <Text type="supporting">
                      {formatNumber(transition.downloads)}
                    </Text>
                  </HStack>
                  <HStack gap={1} vAlign="center">
                    <Icon icon="heart" size="small" />
                    <Text type="supporting">
                      {formatNumber(transition.likes)}
                    </Text>
                  </HStack>
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>

      {/* Categories Section */}
      <VStack gap={6}>
        <Heading level={2}>Browse by Category</Heading>
        <Grid columns={{minWidth: 160}} gap={3}>
          {categories.map((category) => (
            <ClickableCard key={category.id} href={category.href}>
              <Center height={80}>
                <VStack gap={2} hAlign="center">
                  <Icon icon={category.icon} />
                  <Text type="label">{category.name}</Text>
                </VStack>
              </Center>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>

      {/* Stats Section */}
      <Section variant="muted" padding={8}>
        <Grid columns={{minWidth: 200}} gap={6}>
          {stats.map((stat) => (
            <Center key={stat.label}>
              <VStack gap={1} hAlign="center">
                <Heading level={2}>{stat.value}</Heading>
                <Text type="supporting">{stat.label}</Text>
              </VStack>
            </Center>
          ))}
        </Grid>
      </Section>
    </AppLayout>
  );
}

"use client";

import AppLayout from "@/components/AppLayout";
import {VStack, HStack, StackItem} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {IconButton} from "@astryxdesign/core/IconButton";
import {Grid} from "@astryxdesign/core/Grid";
import {Card} from "@astryxdesign/core/Card";
import {ClickableCard} from "@astryxdesign/core/ClickableCard";
import {AspectRatio} from "@astryxdesign/core/AspectRatio";
import {Badge} from "@astryxdesign/core/Badge";
import {Thumbnail} from "@astryxdesign/core/Thumbnail";
import {Divider} from "@astryxdesign/core/Divider";
import {MetadataList, MetadataListItem} from "@astryxdesign/core/MetadataList";
import {Token} from "@astryxdesign/core/Token";
import {Breadcrumbs, BreadcrumbItem} from "@astryxdesign/core/Breadcrumbs";

const relatedTransitions = [
  {
    id: 1,
    title: "Ink Bleed",
    category: "Wipe",
    author: "motioncraft",
    image: "https://placehold.co/480x270/2c3e50/e0e0e0?text=Ink+Bleed",
    href: "/transitions/ink-bleed",
  },
  {
    id: 2,
    title: "Digital Dissolve",
    category: "Wipe",
    author: "pixelwizard",
    image: "https://placehold.co/480x270/8e44ad/e0e0e0?text=Digital+Dissolve",
    href: "/transitions/digital-dissolve",
  },
  {
    id: 3,
    title: "Shatter Wipe",
    category: "Wipe",
    author: "vfxmaster",
    image: "https://placehold.co/480x270/e74c3c/e0e0e0?text=Shatter+Wipe",
    href: "/transitions/shatter-wipe",
  },
  {
    id: 4,
    title: "Glitch Slide",
    category: "Glitch",
    author: "editpro",
    image: "https://placehold.co/480x270/1abc9c/e0e0e0?text=Glitch+Slide",
    href: "/transitions/glitch-slide",
  },
];

export default function TransitionDetailPage() {
  return (
    <AppLayout activePage="browse">
      <VStack gap={6}>
        {/* Breadcrumbs */}
        <Breadcrumbs>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/browse">Browse</BreadcrumbItem>
          <BreadcrumbItem href="/wipe">Wipe</BreadcrumbItem>
          <BreadcrumbItem>Pixel Storm</BreadcrumbItem>
        </Breadcrumbs>

        {/* Main Content */}
        <Grid columns={2} gap={6}>
          {/* Left Column - Preview Area */}
          <VStack gap={4}>
            <Card padding={0}>
              <AspectRatio ratio={16 / 9}>
                <img
                  src="https://placehold.co/960x540/1a1a2e/e0e0e0?text=Pixel+Storm+Preview"
                  alt="Pixel Storm preview"
                  width="100%"
                  height="100%"
                />
              </AspectRatio>
            </Card>

            <HStack gap={2}>
              <Thumbnail
                src="https://placehold.co/120x68/2c3e50/e0e0e0?text=Angle+1"
                alt="Preview angle 1"
              />
              <Thumbnail
                src="https://placehold.co/120x68/533483/e0e0e0?text=Angle+2"
                alt="Preview angle 2"
              />
              <Thumbnail
                src="https://placehold.co/120x68/0f3460/e0e0e0?text=Angle+3"
                alt="Preview angle 3"
              />
            </HStack>

            <Card padding={4}>
              <VStack gap={3}>
                <Heading level={3}>Preview Controls</Heading>
                <HStack gap={3}>
                  <Button label="Play" />
                  <Button label="Slow Motion" />
                  <Button label="Loop" />
                </HStack>
              </VStack>
            </Card>
          </VStack>

          {/* Right Column - Info Area */}
          <VStack gap={5}>
            <VStack gap={2}>
              <HStack gap={2} vAlign="center">
                <Heading level={1}>Pixel Storm</Heading>
                <Badge variant="purple">Premium</Badge>
              </HStack>
              <Text type="supporting">
                by @motioncraft &bull; Uploaded Jan 15, 2025
              </Text>
            </VStack>

            <Text>
              Pixel Storm is a high-energy wipe transition that breaks your
              footage into thousands of individual pixels, scattering them across
              the screen in a controlled chaos pattern before reassembling into
              the next scene. Perfect for music videos, gaming content, and
              action sequences where you want maximum visual impact. The
              transition features customizable particle density, direction
              control, and color-aware pixel sorting for a polished, professional
              look.
            </Text>

            <Divider />

            <MetadataList>
              <MetadataListItem label="Category">
                <Badge>Wipe</Badge>
              </MetadataListItem>
              <MetadataListItem label="Duration">0.8s</MetadataListItem>
              <MetadataListItem label="Resolution">
                4K (3840&times;2160)
              </MetadataListItem>
              <MetadataListItem label="File Size">12.4 MB</MetadataListItem>
              <MetadataListItem label="License">Commercial Use</MetadataListItem>
            </MetadataList>

            <Divider />

            <VStack gap={2}>
              <Heading level={4}>Compatible Software</Heading>
              <HStack gap={2} wrap="wrap">
                <Badge>After Effects</Badge>
                <Badge>Premiere Pro</Badge>
                <Badge>DaVinci Resolve</Badge>
                <Badge>Final Cut Pro</Badge>
              </HStack>
            </VStack>

            <Divider />

            <VStack gap={2}>
              <Heading level={4}>Tags</Heading>
              <HStack gap={2} wrap="wrap">
                <Token label="cinematic" />
                <Token label="dramatic" />
                <Token label="pixel" />
                <Token label="distortion" />
                <Token label="glitch" />
              </HStack>
            </VStack>

            <HStack gap={3}>
              <StackItem size="fill">
                <Button variant="primary" label="Download" />
              </StackItem>
              <Button variant="secondary" label="Add to Collection" />
              <IconButton icon="wrench" label="More options" />
            </HStack>

            <HStack gap={6}>
              <HStack gap={1} vAlign="center">
                <Text>12,847</Text>
                <Text type="supporting">downloads</Text>
              </HStack>
              <HStack gap={1} vAlign="center">
                <Text>2,341</Text>
                <Text type="supporting">likes</Text>
              </HStack>
            </HStack>
          </VStack>
        </Grid>

        {/* Related Transitions */}
        <VStack gap={4}>
          <Heading level={2}>Related Transitions</Heading>
          <Grid columns={{minWidth: 240}} gap={4}>
            {relatedTransitions.map((transition) => (
              <ClickableCard key={transition.id} href={transition.href}>
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={transition.image}
                    alt={transition.title}
                    width="100%"
                    height="100%"
                  />
                </AspectRatio>
                <VStack gap={1} padding={3}>
                  <Heading level={4}>{transition.title}</Heading>
                  <HStack gap={2} vAlign="center">
                    <Badge>{transition.category}</Badge>
                    <Text type="supporting">by @{transition.author}</Text>
                  </HStack>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        </VStack>
      </VStack>
    </AppLayout>
  );
}

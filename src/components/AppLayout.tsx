"use client";

import {useState, type ReactNode} from "react";
import {AppShell} from "@astryxdesign/core/AppShell";
import {TopNav, TopNavHeading, TopNavItem} from "@astryxdesign/core/TopNav";
import {SideNav, SideNavItem, SideNavSection} from "@astryxdesign/core/SideNav";
import {TextInput} from "@astryxdesign/core/TextInput";
import {Button} from "@astryxdesign/core/Button";
import {HStack} from "@astryxdesign/core/Stack";
import {Icon} from "@astryxdesign/core/Icon";

type Props = {
  children: ReactNode;
  activePage?: string;
};

export default function AppLayout({children, activePage}: Props) {
  const [searchValue, setSearchValue] = useState("");

  const topNav = (
    <TopNav
      heading={
        <TopNavHeading>Transitiony</TopNavHeading>
      }
      startContent={
        <>
          <TopNavItem
            label="Browse"
            href="/browse"
            isSelected={activePage === "browse"}
          />
          <TopNavItem
            label="Collections"
            href="/collections"
            isSelected={activePage === "collections"}
          />
          <TopNavItem
            label="Submit"
            href="/submit"
            isSelected={activePage === "submit"}
          />
        </>
      }
      endContent={
        <HStack gap={3} vAlign="center">
          <TextInput
            size="sm"
            isLabelHidden
            label="Search"
            placeholder="Search transitions..."
            startIcon="search"
            hasClear
            value={searchValue}
            onChange={setSearchValue}
          />
          <Button label="Sign In" href="/login" variant="secondary" />
        </HStack>
      }
    />
  );

  const sideNav = (
    <SideNav collapsible>
      <SideNavSection title="Browse">
        <SideNavItem href="/browse" isSelected={activePage === "browse"} label="All Transitions" />
        <SideNavItem href="/browse?cat=wipe" label="Wipe" />
        <SideNavItem href="/browse?cat=fade" label="Fade" />
        <SideNavItem href="/browse?cat=zoom" label="Zoom" />
        <SideNavItem href="/browse?cat=slide" label="Slide" />
        <SideNavItem href="/browse?cat=glitch" label="Glitch" />
        <SideNavItem href="/browse?cat=particle" label="Particle" />
        <SideNavItem href="/browse?cat=blur" label="Blur" />
        <SideNavItem href="/browse?cat=3d" label="3D" />
      </SideNavSection>
      <SideNavSection title="Collections">
        <SideNavItem href="/collections" isSelected={activePage === "collections"} label="Editor's Choice" />
        <SideNavItem href="/collections" label="Trending" />
        <SideNavItem href="/collections" label="Music Videos" />
        <SideNavItem href="/collections" label="Cinematic" />
      </SideNavSection>
      <SideNavSection title="Account">
        <SideNavItem href="/profile" isSelected={activePage === "profile"} label="My Uploads" />
        <SideNavItem href="/favorites" isSelected={activePage === "favorites"} label="Favorites" />
        <SideNavItem href="/downloads" isSelected={activePage === "downloads"} label="Downloads" />
        <SideNavItem href="/settings" isSelected={activePage === "settings"} label="Settings" />
      </SideNavSection>
    </SideNav>
  );

  return (
    <AppShell
      variant="elevated"
      contentPadding={6}
      topNav={topNav}
      sideNav={sideNav}
    >
      {children}
    </AppShell>
  );
}

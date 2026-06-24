"use client";

import {useState} from "react";
import AppLayout from "@/components/AppLayout";
import {VStack, HStack} from "@astryxdesign/core/Stack";
import {Text, Heading} from "@astryxdesign/core/Text";
import {Button} from "@astryxdesign/core/Button";
import {Card} from "@astryxdesign/core/Card";
import {Grid, GridSpan} from "@astryxdesign/core/Grid";
import {TextInput} from "@astryxdesign/core/TextInput";
import {TextArea} from "@astryxdesign/core/TextArea";
import {Switch} from "@astryxdesign/core/Switch";
import {Selector} from "@astryxdesign/core/Selector";
import {Avatar} from "@astryxdesign/core/Avatar";
import {Divider} from "@astryxdesign/core/Divider";
import {ProgressBar} from "@astryxdesign/core/ProgressBar";
import {List, ListItem} from "@astryxdesign/core/List";
import {Badge} from "@astryxdesign/core/Badge";

const settingsNavItems = [
  "Profile",
  "Notifications",
  "Privacy",
  "Downloads",
  "Billing",
];

const formatOptions = [
  {label: "After Effects (.aep)", value: "aep"},
  {label: "Premiere Pro (.prproj)", value: "prproj"},
  {label: "DaVinci Resolve (.drp)", value: "drp"},
  {label: "Final Cut Pro (.fcpxml)", value: "fcpxml"},
];

const resolutionOptions = [
  {label: "HD (1920×1080)", value: "hd"},
  {label: "2K (2560×1440)", value: "2k"},
  {label: "4K (3840×2160)", value: "4k"},
];

const visibilityOptions = [
  {label: "Everyone", value: "everyone"},
  {label: "Followers only", value: "followers"},
  {label: "Only me", value: "me"},
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("Profile");

  // Profile state
  const [displayName, setDisplayName] = useState("John Doe");
  const [username, setUsername] = useState("@johndoe");
  const [email, setEmail] = useState("john@example.com");
  const [bio, setBio] = useState("Motion designer & filmmaker");
  const [website, setWebsite] = useState("https://johndoe.com");

  // Notifications state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [downloadNotifications, setDownloadNotifications] = useState(true);
  const [commentNotifications, setCommentNotifications] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(false);

  // Privacy state
  const [publicProfile, setPublicProfile] = useState(true);
  const [showDownloadHistory, setShowDownloadHistory] = useState(false);
  const [allowMessages, setAllowMessages] = useState(true);
  const [favoritesVisibility, setFavoritesVisibility] = useState("everyone");

  // Downloads state
  const [defaultFormat, setDefaultFormat] = useState("aep");
  const [defaultResolution, setDefaultResolution] = useState("hd");
  const [autoExtract, setAutoExtract] = useState(false);

  return (
    <AppLayout activePage="settings">
      <VStack gap={6}>
        {/* Page Header */}
        <VStack gap={2}>
          <Heading level={1}>Settings</Heading>
          <Text type="supporting">
            Manage your account preferences and profile
          </Text>
        </VStack>

        {/* Settings Layout */}
        <Grid columns={5} gap={6}>
          {/* Left Sidebar */}
          <GridSpan columns={1}>
            <VStack gap={1}>
              {settingsNavItems.map((item) => (
                <Button
                  key={item}
                  variant={activeSection === item ? "primary" : "secondary"}
                  label={item}
                  onClick={() => setActiveSection(item)}
                />
              ))}
            </VStack>
          </GridSpan>

          {/* Right Content Area */}
          <GridSpan columns={4}>
            <VStack gap={6}>
              {/* Profile Section */}
              {activeSection === "Profile" && (
                <VStack gap={6}>
                  <Heading level={2}>Profile</Heading>
                  <VStack gap={4}>
                    <HStack gap={4} vAlign="center">
                      <Avatar size="lg" name="Your Name" />
                      <VStack gap={1}>
                        <Button variant="secondary" label="Change Avatar" />
                        <Text type="supporting">
                          JPG, PNG, or GIF. Max 2MB.
                        </Text>
                      </VStack>
                    </HStack>
                    <Grid columns={2} gap={4}>
                      <TextInput
                        label="Display Name"
                        value={displayName}
                        onChange={setDisplayName}
                      />
                      <TextInput
                        label="Username"
                        value={username}
                        onChange={setUsername}
                      />
                    </Grid>
                    <TextInput
                      label="Email"
                      value={email}
                      onChange={setEmail}
                      type="email"
                    />
                    <TextArea
                      label="Bio"
                      value={bio}
                      onChange={setBio}
                      maxLength={250}
                      rows={3}
                    />
                    <TextInput
                      label="Website"
                      value={website}
                      onChange={setWebsite}
                      placeholder="https://"
                    />
                    <Divider />
                    <HStack gap={3} justify="end">
                      <Button variant="secondary" label="Cancel" />
                      <Button variant="primary" label="Save Changes" />
                    </HStack>
                  </VStack>
                </VStack>
              )}

              {/* Notifications Section */}
              {activeSection === "Notifications" && (
                <VStack gap={6}>
                  <Heading level={2}>Notifications</Heading>
                  <VStack gap={4}>
                    <Switch
                      label="Email notifications"
                      description="Receive email updates about new features and community activity"
                      value={emailNotifications}
                      onChange={setEmailNotifications}
                    />
                    <Switch
                      label="Download notifications"
                      description="Get notified when someone downloads your transitions"
                      value={downloadNotifications}
                      onChange={setDownloadNotifications}
                    />
                    <Switch
                      label="Comment notifications"
                      description="Get notified when someone comments on your uploads"
                      value={commentNotifications}
                      onChange={setCommentNotifications}
                    />
                    <Switch
                      label="Newsletter"
                      description="Weekly digest of trending transitions and creator highlights"
                      value={newsletter}
                      onChange={setNewsletter}
                    />
                    <Switch
                      label="Marketing emails"
                      description="Promotional offers and partnership opportunities"
                      value={marketingEmails}
                      onChange={setMarketingEmails}
                    />
                  </VStack>
                </VStack>
              )}

              {/* Privacy Section */}
              {activeSection === "Privacy" && (
                <VStack gap={6}>
                  <Heading level={2}>Privacy</Heading>
                  <VStack gap={4}>
                    <Switch
                      label="Public profile"
                      description="Allow others to see your profile and uploads"
                      value={publicProfile}
                      onChange={setPublicProfile}
                    />
                    <Switch
                      label="Show download history"
                      description="Display your download history on your profile"
                      value={showDownloadHistory}
                      onChange={setShowDownloadHistory}
                    />
                    <Switch
                      label="Allow messages"
                      description="Let other creators send you direct messages"
                      value={allowMessages}
                      onChange={setAllowMessages}
                    />
                    <Selector
                      label="Who can see your favorites"
                      options={visibilityOptions}
                      value={favoritesVisibility}
                      onChange={setFavoritesVisibility}
                    />
                  </VStack>
                </VStack>
              )}

              {/* Downloads Section */}
              {activeSection === "Downloads" && (
                <VStack gap={6}>
                  <Heading level={2}>Download Preferences</Heading>
                  <VStack gap={4}>
                    <Selector
                      label="Default format"
                      options={formatOptions}
                      value={defaultFormat}
                      onChange={setDefaultFormat}
                    />
                    <Selector
                      label="Default resolution"
                      options={resolutionOptions}
                      value={defaultResolution}
                      onChange={setDefaultResolution}
                    />
                    <Switch
                      label="Auto-extract after download"
                      description="Automatically unzip downloaded transition files"
                      value={autoExtract}
                      onChange={setAutoExtract}
                    />
                  </VStack>
                </VStack>
              )}

              {/* Billing Section */}
              {activeSection === "Billing" && (
                <VStack gap={6}>
                  <Heading level={2}>Billing &amp; Subscription</Heading>
                  <Card>
                    <VStack gap={3}>
                      <HStack justify="between">
                        <Heading level={3}>Free Plan</Heading>
                        <Badge variant="neutral">Current</Badge>
                      </HStack>
                      <Text type="supporting">
                        Basic access with limited downloads
                      </Text>
                      <ProgressBar
                        label="Monthly downloads"
                        value={8}
                        max={20}
                        hasValueLabel
                        formatValueLabel={(value, max) =>
                          `${value} of ${max}`
                        }
                      />
                    </VStack>
                  </Card>
                  <Card variant="muted">
                    <VStack gap={3}>
                      <Heading level={3}>
                        Pro Plan — $9.99/mo
                      </Heading>
                      <List>
                        <ListItem>Unlimited downloads</ListItem>
                        <ListItem>Early access to new transitions</ListItem>
                        <ListItem>Priority support</ListItem>
                        <ListItem>Commercial license included</ListItem>
                      </List>
                      <Button variant="primary" label="Upgrade to Pro" />
                    </VStack>
                  </Card>
                </VStack>
              )}
            </VStack>
          </GridSpan>
        </Grid>
      </VStack>
    </AppLayout>
  );
}

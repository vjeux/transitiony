"use client";

import {useState} from 'react';
import {VStack, HStack, StackItem} from '@astryxdesign/core/Stack';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Divider} from '@astryxdesign/core/Divider';
import {Link} from '@astryxdesign/core/Link';
import {Section} from '@astryxdesign/core/Section';
import {Center} from '@astryxdesign/core/Center';
import {Icon} from '@astryxdesign/core/Icon';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <Center height="100vh">
      <Card padding={0} maxWidth={900} width="100%">
        <Grid columns={2}>
          <Section variant="muted" padding={6} height="100%">
            <VStack gap={4} height="100%">
              <HStack gap={2} vAlign="center">
                <Icon icon="info" />
                <Heading level={3}>Transitiony</Heading>
              </HStack>
              <StackItem size="fill" />
              <Center height="100%">
                <VStack gap={3} hAlign="center">
                  <Heading level={2}>Join the Community</Heading>
                  <Text type="supporting">
                    Over 2,800 creators sharing 12,400+ transitions
                  </Text>
                  <VStack gap={2}>
                    <HStack gap={2}>
                      <Icon icon="check" />
                      <Text>Free downloads every week</Text>
                    </HStack>
                    <HStack gap={2}>
                      <Icon icon="check" />
                      <Text>Upload and share your work</Text>
                    </HStack>
                    <HStack gap={2}>
                      <Icon icon="check" />
                      <Text>Build your portfolio</Text>
                    </HStack>
                  </VStack>
                </VStack>
              </Center>
              <StackItem size="fill" />
              <Text type="supporting">Trusted by creators worldwide</Text>
            </VStack>
          </Section>
          <Section padding={6}>
            <Center height="100%">
              <VStack gap={6} width="100%">
                <VStack gap={1}>
                  <Heading level={2}>Sign In</Heading>
                  <Text type="supporting">Enter your credentials to continue</Text>
                </VStack>
                <VStack gap={3}>
                  <TextInput
                    label="Email"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={setEmail}
                  />
                  <TextInput
                    label="Password"
                    placeholder="••••••••"
                    type="password"
                    value={password}
                    onChange={setPassword}
                  />
                  <HStack justify="between" vAlign="center">
                    <CheckboxInput
                      label="Remember me"
                      value={rememberMe}
                      onChange={setRememberMe}
                    />
                    <Link href="#">Forgot password?</Link>
                  </HStack>
                </VStack>
                <Button variant="primary" label="Sign In" width="100%" />
                <Divider label="or" />
                <Grid columns={2} gap={3}>
                  <Button variant="secondary" label="Google" />
                  <Button variant="secondary" label="GitHub" />
                </Grid>
                <Center>
                  <HStack gap={1}>
                    <Text type="supporting">Don&apos;t have an account?</Text>
                    <Link href="#">Sign up</Link>
                  </HStack>
                </Center>
              </VStack>
            </Center>
          </Section>
        </Grid>
      </Card>
    </Center>
  );
}

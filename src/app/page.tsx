import React from 'react';
import {
	Heading,
	Text,
	Flex,
	Button,
	Avatar,
	LetterFx,
	RevealFx,
} from '@/once-ui/components';
import Link from 'next/link';
import ProgrammingLangs from '@/modules/ProgrammingLangs';

import { Space_Grotesk } from 'next/font/google';
import AboutMe from '@/modules/AboutMe';

const spaceGrotsk = Space_Grotesk({ subsets: ['latin'] });

export default function Home() {
	return (
		<Flex
			fillWidth
			paddingTop="l"
			paddingX="l"
			direction="column"
			alignItems="center"
			flex={1}
			className={spaceGrotsk.className}
		>
			<Flex
				position="relative"
				as="section"
				overflow="hidden"
				fillWidth
				minHeight="0"
				maxWidth={68}
				direction="column"
				alignItems="center"
				flex={1}
			>
				<Flex
					as="main"
					direction="column"
					justifyContent="center"
					fillWidth
					fillHeight
					padding="l"
					gap="l"
				>
					<Flex
						mobileDirection="column"
						fillWidth
						gap="24"
						alignItems="center"
						justifyContent="center"
					>
						<Flex direction="column" alignItems="center">
							<img height={200}
								 width={200}

								src="./images/niclas.webp"

							/>
							<Heading
								wrap="balance"
								variant="display-strong-s"
								style={{ marginTop: '16px' }}
							>
								<LetterFx
									trigger={'instant'}
									className={'font-code'}
									style={{
										textShadow:
											'0 0 5px rgba(255, 255, 255, 0.8)',
									}}
								>
									Hey i am Niclas
								</LetterFx>
							</Heading>
						</Flex>
					</Flex>

					<AboutMe />


					<Flex direction="column" alignItems="center" justifyContent="center" style={{ marginTop: '24px', textAlign: 'center' }}>

						<RevealFx speed={'medium'} delay={0} translateY={0} trigger>
							<ProgrammingLangs />
						</RevealFx>
					</Flex>


				</Flex>
			</Flex>

			<Heading
				variant="display-strong-m"
				style={{
					textAlign: 'center',
					fontWeight: 'bold',
					marginBottom: '20px',
					textShadow: '0 0 5px rgba(255, 255, 255, 0.8)',
				}}
			>
				Coming soon...
			</Heading>

			<Flex
				as="footer"
				position="relative"
				fillWidth
				paddingX="l"
				paddingY="m"
				justifyContent="space-between"
			>
				<Text variant="body-default-s" onBackground="neutral-weak">
					© 2024 Once UI,{' '}
					<Link href="https://github.com/once-ui-system/nextjs-starter?tab=MIT-1-ov-file">
						MIT License
					</Link>
				</Text>
				<Flex gap="12">
					<Button
						href="https://github.com/neioox"
						prefixIcon="github"
						size="s"
						variant="tertiary"
					>
						GitHub
					</Button>
					<Button
						href="https://discord.com/invite/5EyAQ4eNdS"
						prefixIcon="discord"
						size="s"
						variant="tertiary"
					>
						Discord
					</Button>
					<Button
						href="mailto:youremail@example.com"
						prefixIcon={'mail'}
						size="s"
						variant="tertiary"
					>
						Mail
					</Button>
					<Button
						href="https://linkedin.com/in/yourlinkedin"
						prefixIcon="linkedin"
						size="s"
						variant="tertiary"
					>
						LinkedIn
					</Button>
				</Flex>
			</Flex>
		</Flex>
	);
}

import { FaXTwitter, FaDiscord } from 'react-icons/fa6';
import { Send } from 'lucide-react';
import { SiDunked } from 'react-icons/si';
import { SectionHeading } from '@/components/ui/section-heading';
import { ContactCard } from '@/components/ui/contact-card';

const contacts = [
	{
		platformLabel: 'Twitter',
		handle: '@cactusdata',
		icon: <FaXTwitter className='size-5' />,
		href: 'https://x.com',
	},
	{
		platformLabel: 'Telegram',
		handle: '@cactusdata',
		icon: <Send className='size-5' />,
		href: 'https://t.me',
	},
	{
		platformLabel: 'Discord',
		handle: 'cactusdata',
		icon: <FaDiscord className='size-5' />,
		href: 'https://discord.gg',
	},
	{
		platformLabel: 'Dune',
		handle: 'cactusdata',
		icon: <DuneLogo />,
		href: 'https://dune.com',
	},
];

/* Simple Dune logo placeholder since react-icons may not have it */
function DuneLogo() {
	return <span className='text-sm font-bold text-zinc-400'>D</span>;
}

export function ContactSection() {
	return (
		<section id='contact' className='px-4 pt-16 pb-20 sm:px-6'>
			<div className='mx-auto max-w-6xl'>
				<SectionHeading number='06' title='Contact' />
				<div className='mt-3 border-t border-white/10' />

				<p className='mt-6 max-w-lg text-sm leading-relaxed text-zinc-400'>
					Interested in dashboards, analytics, or collaboration? Reach out on
					any of these platforms.
				</p>

				<div className='mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4'>
					{contacts.map((c) => (
						<ContactCard
							key={c.platformLabel}
							icon={c.icon}
							platformLabel={c.platformLabel}
							handle={c.handle}
							href={c.href}
						/>
					))}
				</div>
			</div>
		</section>
	);
}

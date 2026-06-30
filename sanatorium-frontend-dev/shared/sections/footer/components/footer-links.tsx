import Link from 'next/link';
import { FC } from 'react';

import { cn } from '~/lib/utils';

type LinkType = { title: string; href: string };

interface FooterLinksProps {
	links: LinkType[];
	title?: string;
	linkClassName?: string;
	containerClassName?: string;
}

export const FooterLinks: FC<FooterLinksProps> = ({
	title,
	links,
	linkClassName,
	containerClassName,
}) => (
	<div className="flex flex-col gap-5">
		<span className="font-semibold text-xl">{title}</span>
		<div className={cn('flex flex-col gap-4', containerClassName)}>
			{links.map(({ title, href }, i) => (
				<Link key={i} href={href} className={linkClassName}>
					{title}
				</Link>
			))}
		</div>
	</div>
);

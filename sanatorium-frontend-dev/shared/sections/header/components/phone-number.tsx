import { PhoneIcon } from 'lucide-react';
import Link from 'next/link';

import { ContactConstants } from '~/lib/constants';
import { cn } from '~/lib/utils';

export const PhoneNumber = () => (
	<Link
		href={`tel:${ContactConstants.BY_PHONE}`}
		className={cn(
			'hidden items-center gap-2.5',
			'sm:flex md:text-xs lg:text-base'
		)}
	>
		<div
			className={cn(
				'rounded-full bg-gray h-full px-2.5 py-2.5',
				'md:max-lg:hidden'
			)}
		>
			<PhoneIcon className="fill-primary text-transparent" size={14} />
		</div>
		<span className="font-medium">{ContactConstants.BY_PHONE}</span>
	</Link>
);

import Image, { ImageProps, StaticImageData } from 'next/image';
import { PropsWithChildren } from 'react';

import { cn } from '~/lib/utils';

interface BackgroundImageCardProps extends PropsWithChildren {
	src: string | StaticImageData;
	className?: string;
	cardClassName?: string;
	imageClassName?: string;
	imageProps?: Partial<ImageProps>;
}

export const BackgroundImageCard = ({
	src,
	children,
	className,
	cardClassName,
	imageClassName,
	imageProps,
}: BackgroundImageCardProps) => (
	<div
		className={cn(
			'rounded-4xl overflow-hidden bg-cover bg-center relative min-h-40',
			cardClassName
		)}
	>
		<Image
			src={src}
			alt={''}
			{...imageProps}
			className={cn('h-full w-full object-center object-cover', imageClassName)}
		/>
		<div className={cn('absolute inset-0', className)}>{children}</div>
	</div>
);

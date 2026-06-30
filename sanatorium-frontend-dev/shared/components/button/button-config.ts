import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
	`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all cursor-pointer 
	disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:border-ring focus-visible:ring-ring/50 
	focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 
	aria-invalid:border-destructive`,
	{
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground hover:bg-black',
				destructive:
					'bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
				outline:
					'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
				secondary:
					'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
				ghost:
					'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
				gray: 'bg-gray rounded-full py-2.5 px-1 text-md hover:bg-gray/70 md:px-4 md:text-xs lg:text-base',
				black: 'bg-black text-white rounded-xl hover:bg-primary',
				inverted:
					'bg-white text-black rounded-xl hover:bg-primary hover:text-white',
				link: 'text-primary underline-offset-4 hover:underline',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	}
);

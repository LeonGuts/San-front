const RouteConstants = {
	INDEX: '/',
	CONSULTING: '/#support',
} as const;

const ContactConstants = {
	BY_PHONE: '+375 (44) 581-56-11',
	WHATSAPP: 'https://wa.me/375293442696',
	TELEGRAM: 'tg://resolve?domain=sanatoriumbel',
	MAIL: 'mailto:info.sanatorium@gmail.com',
} as const;

const IconConstants = {
	Dimensions: {
		xs: 20,
		sm: 24,
		md: 32,
		lg: 56,
	},
} as const;

export { RouteConstants, ContactConstants, IconConstants };

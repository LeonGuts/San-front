type SectionItemConfig = {
	title: string;
	description: string;
	iconHref: string;
	className?: string;
};

export const sectionConfig: SectionItemConfig[] = [
	{
		title: 'Заявка или звонок',
		description:
			'Вы оставляете заявку через форму на сайте или звоните по указанному номеру телефона',
		iconHref:
			'https://static.tildacdn.com/tild3462-6666-4735-b834-613731343339/1.svg',
		className: 'bg-white/50',
	},
	{
		title: 'Уточнение деталей',
		description:
			'Мы уточняем детали и ваши пожелания по санаторно-курортному лечению',
		iconHref:
			'https://static.tildacdn.com/tild6134-3537-4661-b433-343638373432/2.svg',
	},
	{
		title: 'Подбор санатория',
		description:
			'Эксперт подбирает оптимальный вариант санатория исходя из ваших медицинских показаний и личных предпочтений',
		iconHref:
			'https://static.tildacdn.com/tild3336-6264-4336-b561-366132303534/3.svg',
	},
	{
		title: 'Оформление и оплата',
		description:
			'Мы готовим для вас договор и счет, вы оплачиваете путевку любым удобным способом',
		iconHref:
			'https://static.tildacdn.com/tild3733-6437-4635-b137-366638333637/4.svg',
	},
	{
		title: 'Клиентское сопровождение',
		description:
			'Мы заботимся о вас на протяжении всего отдыха: подготовим документы, организуем трансфер и окажем поддержку до конца поездки',
		iconHref:
			'https://static.tildacdn.com/tild3033-3333-4736-a132-656239353038/5.svg',
		className: 'sm:col-span-2 bg-white/50',
	},
];

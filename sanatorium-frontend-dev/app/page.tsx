import {
	AdvantagesSection,
	AnswerQuestionsSection,
	HowWeWorkSection,
	LeaveRequestSection,
	PromotionBannerSection,
	RecomendationsSection,
	ReviewSection,
	RewardSection,
	SanatoriumIntroSection,
	SearchSection,
	TeamSection,
	ThirdPartySection,
} from '~/modules/home-page/sections';

const Home = () => (
	<div className="flex flex-col gap-20 items-center overflow-hidden">
		<SanatoriumIntroSection />
		<SearchSection />
		<PromotionBannerSection />
		<RecomendationsSection />
		<ThirdPartySection />
		<AdvantagesSection />
		<LeaveRequestSection />
		<HowWeWorkSection />
		<TeamSection />
		<RewardSection />
		<ReviewSection />
		<AnswerQuestionsSection />
	</div>
);

export default Home;

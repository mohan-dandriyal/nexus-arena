import data from "@/data/template.json";

const category = data.categories.NexusArena;
const templateData = category.sections;

/* ---------- Common ---------- */
export const InnerContent = templateData.NexusArenaInnerContentData.variants.NexusArenaInnerContentData;
const metadataExtras = templateData.NexusArenaMetadataExtrasData.variants.NexusArenaMetadataExtrasData;
export const SiteData = { ...data.common.Metadata, ...metadataExtras, lang: data.common.Metadata.language };
export const ContactInfo = templateData.NexusArenaContactData.variants.NexusArenaContactData;
export const HeaderData = data.common.Header.variants.NexusArenaHeader1;
export const FooterData = data.common.Footer.variants.NexusArenaFooter1;
export const UiData = templateData.NexusArenaUIData.variants.NexusArenaUIData;
export const FormsData = templateData.NexusArenaFormsData.variants.NexusArenaFormsData;

/* ---------- Pages ---------- */
export const PageData = templateData.NexusArenaPageData.variants.NexusArenaPageData;

/* ---------- Sections ---------- */
export const HeroData = templateData.HomeHero.variants.NexusArenaHomeHero1;
export const StatsData = {
  venue: templateData.Stats.variants.NexusArenaStats1,
  esports: templateData.Stats.variants.NexusArenaStats2,
};
export const HomeAboutData = templateData.HomeAbout.variants.NexusArenaHomeAbout1;
export const HomeGamesData = templateData.HomeGames.variants.NexusArenaHomeGames1;
export const HomeExperiencesData = templateData.HomeExperiences.variants.NexusArenaHomeExperiences1;
export const ServicesData = templateData.Services.variants.NexusArenaServices1;
export const WhyChooseData = templateData.WhyChoose.variants.NexusArenaWhyChoose1;
export const HomeEventsData = templateData.HomeEvents.variants.NexusArenaHomeEvents1;
export const PricingData = templateData.Pricing.variants.NexusArenaPricing1;
export const GalleryData = templateData.Gallery.variants.NexusArenaGallery1;
export const StepsData = {
  booking: templateData.Steps.variants.NexusArenaSteps1,
  eventDay: templateData.Steps.variants.NexusArenaSteps2,
};
export const TestimonialData = templateData.Testimonials.variants.NexusArenaTestimonials1;
export const FaqData = templateData.Faq.variants.NexusArenaFaq1;
export const VisitData = templateData.Visit.variants.NexusArenaVisit1;
export const PlayGuideData = templateData.PlayGuide.variants.NexusArenaPlayGuide1;
export const GamesData = templateData.Games.variants.NexusArenaGames1;
export const EventsData = templateData.Events.variants.NexusArenaEvents1;
export const TeamsData = templateData.Teams.variants.NexusArenaTeams1;
export const ArticlesData = templateData.Articles.variants.NexusArenaArticles1;
export const VenueData = templateData.Venue.variants.NexusArenaVenue1;
export const GearData = templateData.Gear.variants.NexusArenaGear1;
export const CommunityData = templateData.Community.variants.NexusArenaCommunity1;
export const ContactPageData = templateData.ContactPage.variants.NexusArenaContactPage1;
export const JoinData = templateData.Join.variants.NexusArenaJoin1;
export const CafeMenuData = templateData.CafeMenu.variants.NexusArenaCafeMenu1;

/* ---------- Types ---------- */
export type SiteDataType = typeof SiteData;
export type ContactInfoType = typeof ContactInfo;
export type HeaderDataType = typeof HeaderData;
export type FooterDataType = typeof FooterData;
export type UiDataType = typeof UiData;
export type FormsType = typeof FormsData;
type PageLayouts = (typeof category)["templateComponents"]["template-1"]["pages"];
type Pages = typeof PageData;
/** Layout entries include the home page and generated detail routes. */
export type AnyPageKey = keyof PageLayouts;
/** Pages with their own SEO and banner content. */
export type PageKey = keyof Pages;
export type PageEntry = Pages[PageKey];
export type PageBanner = PageEntry["banner"];
/** The section list each page declares, e.g. { key: "Games", component: "NexusArenaGames1" }. */
export type PageComponent = PageLayouts[AnyPageKey]["components"][number];

export type HeroDataType = typeof HeroData;
export type HeroSlide = HeroDataType["slides"][number];
export type StatsVariant = keyof typeof StatsData;
export type StatItem = (typeof StatsData)[StatsVariant]["items"][number];
export type StepsVariant = keyof typeof StepsData;
export type PricingPlan = (typeof PricingData.plans)[number];
export type GalleryItem = (typeof GalleryData.items)[number];
export type ServiceItem = (typeof ServicesData.items)[number];
export type PlayerStory = (typeof TestimonialData.items)[number];
export type FaqGroup = (typeof FaqData.groups)[number];
export type QA = FaqGroup["items"][number];
export type PlayGuideKey = keyof typeof PlayGuideData;
export type PlayGuide = (typeof PlayGuideData)[PlayGuideKey];
export type Game = (typeof GamesData.items)[number];
export type Event = (typeof EventsData.items)[number];
export type Team = (typeof TeamsData.items)[number];
export type Article = (typeof ArticlesData.items)[number];
export type Station = (typeof JoinData.stations)[number];
export type MenuCategory = (typeof CafeMenuData.categories)[number];
export type MenuItem = MenuCategory["items"][number];
export type MenuCombo = (typeof CafeMenuData.combos.items)[number];
export type NavItem = HeaderDataType["nav"][number];
export type NavChild = NavItem["children"][number];
export type SiteLink = HeaderDataType["cta"];
export type SocialLink = ContactInfoType["socials"][number];
export type EditorialAction = (typeof CommunityData.editorial.actions)[number];

/* ---------- Derived data ---------- */
export const games = GamesData.items;
export const events = EventsData.items;
export const teams = TeamsData.items;
export const articles = ArticlesData.items;
export const playerStories = TestimonialData.items;
export const gameGenres = Array.from(new Set(games.map(game => game.genre)));
export const getPage = <K extends PageKey>(key: K): Pages[K] => PageData[key];
export const pageMetadata = (key: PageKey) => PageData[key].seo;

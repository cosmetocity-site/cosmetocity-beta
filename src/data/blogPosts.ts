import { Locale } from "./content";
import { ALL_BLOG_LOCALES, BlogPost } from "./blog/types";
import { breastAugmentationPost } from "./blog/breastAugmentation";
import { hairTransplantPost } from "./blog/hairTransplant";
import { dentalVeneersPost } from "./blog/dentalVeneers";
import { rhinoplastyPost } from "./blog/rhinoplasty";
import { tummyTuckPost } from "./blog/tummyTuck";
import { dhiVsSapphireFuePost } from "./blog/dhiVsSapphireFue";
import { dentalImplantsAllOn4Post } from "./blog/dentalImplantsAllOn4";
import { breastLiftImplantsPost } from "./blog/breastLiftImplants";
import { ultrasonicPiezoRhinoplastyPost } from "./blog/ultrasonicPiezoRhinoplasty";
import { mommyMakeoverPost } from "./blog/mommyMakeover";
import { hairGraftsWeakDonorPost } from "./blog/hairGraftsWeakDonor";
import { zirconiaCrownsVsEmaxVeneersPost } from "./blog/zirconiaCrownsVsEmaxVeneers";
import { vaserLipoVsTummyTuckPost } from "./blog/vaserLipoVsTummyTuck";
import { revisionRhinoplastyPost } from "./blog/revisionRhinoplasty";
import { unshavenHairTransplantPost } from "./blog/unshavenHairTransplant";
import { smilesTurkeyDentalPackagesPost } from "./blog/smilesTurkeyDentalPackages";
import { deepPlaneFaceliftNeckLiftPost } from "./blog/deepPlaneFaceliftNeckLift";
import { breastReductionPost } from "./blog/breastReduction";
import { bodyLift360Post } from "./blog/bodyLift360";
import { allOn6VsAllOn4Post } from "./blog/allOn6VsAllOn4";
import { blepharoplastyEyelidSurgeryPost } from "./blog/blepharoplastyEyelidSurgery";
import { beardTransplantPost } from "./blog/beardTransplant";
import { drHasanYilmazRhinoplastyFaceliftPost } from "./blog/drHasanYilmazRhinoplastyFacelift";
import { miniVsFullTummyTuckPost } from "./blog/miniVsFullTummyTuck";
import { sinusLiftBoneGraftPost } from "./blog/sinusLiftBoneGraft";
import { gynecomastiaSurgeryPost } from "./blog/gynecomastiaSurgery";
import { crownVertexHairTransplantPost } from "./blog/crownVertexHairTransplant";
import { roundVsTeardropBreastImplantsPost } from "./blog/roundVsTeardropBreastImplants";

export * from "./blog/types";

export const BLOG_POSTS: BlogPost[] = [
  roundVsTeardropBreastImplantsPost,
  crownVertexHairTransplantPost,
  gynecomastiaSurgeryPost,
  sinusLiftBoneGraftPost,
  miniVsFullTummyTuckPost,
  drHasanYilmazRhinoplastyFaceliftPost,
  beardTransplantPost,
  blepharoplastyEyelidSurgeryPost,
  allOn6VsAllOn4Post,
  bodyLift360Post,
  breastReductionPost,
  deepPlaneFaceliftNeckLiftPost,
  smilesTurkeyDentalPackagesPost,
  unshavenHairTransplantPost,
  revisionRhinoplastyPost,
  vaserLipoVsTummyTuckPost,
  zirconiaCrownsVsEmaxVeneersPost,
  hairGraftsWeakDonorPost,
  mommyMakeoverPost,
  ultrasonicPiezoRhinoplastyPost,
  breastLiftImplantsPost,
  dentalImplantsAllOn4Post,
  dhiVsSapphireFuePost,
  tummyTuckPost,
  breastAugmentationPost,
  hairTransplantPost,
  dentalVeneersPost,
  rhinoplastyPost,
];

export function getBlogPostByLocaleAndSlug(
  locale: Locale,
  articleSlug: string
): BlogPost | undefined {
  return BLOG_POSTS.find(
    (post) => post.slugs[locale] === articleSlug || post.slug === articleSlug
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(
    (post) =>
      post.slug === slug ||
      ALL_BLOG_LOCALES.some((loc) => post.slugs[loc] === slug)
  );
}

export function findPostAndLocaleBySlug(
  slug: string
): { post: BlogPost; locale: Locale } | undefined {
  for (const post of BLOG_POSTS) {
    for (const loc of ALL_BLOG_LOCALES) {
      if (post.slugs[loc] === slug) {
        return { post, locale: loc };
      }
    }
    if (post.slug === slug) {
      return { post, locale: post.primaryLocale ?? "en" };
    }
  }
  return undefined;
}

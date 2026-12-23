import type { Post } from "@/types/post";
import { post as earthquakes } from "./posts/are-earthquakes-getting-more-frequent";
import { post as floods } from "./posts/high-tide-flood-days";
import { post as exoplanets } from "./posts/how-exoplanets-were-found";
import { post as asteroids } from "./posts/asteroids-closer-than-the-moon";
import { post as irsMigration } from "./posts/irs-state-income-migration-2011-2024";
import { post as noise } from "./posts/new-york-noise-complaints";
import { post as parks } from "./posts/national-park-visits-concentration";
import { post as banks } from "./posts/us-commercial-banks-since-1984";
import { post as flights } from "./posts/us-flight-delays-by-departure-hour";
import { post as nobel } from "./posts/nobel-laureates-age-at-award";
import { post as lakes } from "./posts/great-lakes-water-levels";
import { post as hurricanes } from "./posts/atlantic-hurricane-season-timing";
import { post as cpsc } from "./posts/consumer-product-recalls-2025";
import { post as contracts } from "./posts/federal-contract-september-rush";
import { post as lasers } from "./posts/laser-strikes-on-aircraft";
import { post as seaIce } from "./posts/arctic-winter-sea-ice";
import { post as households } from "./posts/average-household-smallest";
import { post as degrees } from "./posts/computer-science-degrees-doubled";
import { post as lightning } from "./posts/us-lightning-deaths-since-1940";
import { post as mail } from "./posts/us-mail-volume-since-1926";
import { post as rules } from "./posts/federal-final-rules-since-1995";
import { post as overdose } from "./posts/us-overdose-deaths-below-2019";
import { post as tariffs } from "./posts/us-tariff-collections-and-refunds";
import { post as tornadoes } from "./posts/us-tornado-reports-doubled";
import { post as recalls } from "./posts/vehicle-recall-concentration";

/** Lane 2 posts. Spread into `samplePosts` in src/data/posts.ts. */
export const lane2Posts: Post[] = [asteroids, earthquakes, irsMigration, overdose, tariffs, noise, floods, recalls, exoplanets, tornadoes, parks, flights, banks, nobel, lakes, hurricanes, rules, cpsc, contracts, mail, lightning, lasers, seaIce, degrees, households];

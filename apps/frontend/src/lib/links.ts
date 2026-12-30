// Where visitors try Hey Markham. One place to change them.

/** The live Hey Markham assistant in the browser. */
export const LIVE_URL = 'https://neurosmx10.utsc.utoronto.ca/heymarkham'

/**
 * Store pages for the mobile app. Empty until the app is published: the buttons then show
 * "Coming soon" instead of linking anywhere. Paste the listing URLs here when they exist.
 */
export const GOOGLE_PLAY_URL = ''
export const APP_STORE_URL = ''

/** Whether the app is in a store yet. Until it is, "get the app" buttons open the live assistant instead. */
export const APP_LISTED = Boolean(APP_STORE_URL || GOOGLE_PLAY_URL)

/**
 * App Store Connect's provider token (App Analytics → Campaigns → a link's `pt`), so campaign
 * and merchant QR links are counted by campaign there. Not a secret. Empty: links go to the
 * listing without a campaign.
 */
export const APP_STORE_PROVIDER_TOKEN = ''

/**
 * The Hey Markham API (no trailing slash), which a merchant's QR page reads its deals from.
 * Empty: the page still shows the store buttons and the app link, without the deals.
 */
export const API_URL = process.env.HEYMARKHAM_API_URL?.replace(/\/+$/, '') ?? ''

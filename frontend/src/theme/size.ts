export const size = {
  icon: { xs: 12, sm: 16, inline: 18, md: 20, lg: 24, emptyState: 28, xl: 32 },
  control: { sm: 36, md: 48, lg: 56 },
  dot: { sm: 6, md: 8 },
  hit: 44,
  /** Cover poster beside the title, 3:4. */
  poster: 72,
  tile: 72,
  /** Icon tile on a list row or failed card. */
  cardIcon: 40,
  /** Quiz progress ring. */
  ring: 56,
  /** Stroke width of the quiz progress ring. */
  ringStroke: 5,
  /** Inset between the quiz progress ring track and its outer edge. */
  ringInset: 6,
  /** Round create button in the docked tab bar. */
  action: 48,
  /** Tab bar chip height (8px vertical padding + 20px label line height). */
  tabChip: 36,
  /** Skeleton bar height (summary list). */
  skeletonHeight: 10,
  /** Skeleton bar widths (summary list). */
  summarySkeletonWidth: { wide: "80%", narrow: "50%" },
  /** Skeleton bar width (quiz card). */
  skeletonWidth: 144,
  /** Vertical hit slop for filter chips. */
  chipHitSlop: 6,
  /** Estimated row height for the summary list. */
  summaryRowEstimate: 88,
  /** Estimated row height for the quiz list. */
  quizRowEstimate: 116,
  /** Empty list state minimum height and header/footer offset. */
  emptyList: { minHeight: 220, offset: 150 },
  /** Main header: the logo leads, the avatar sits a step larger to carry the tap. */
  header: { logo: 40, avatar: 40 },
} as const

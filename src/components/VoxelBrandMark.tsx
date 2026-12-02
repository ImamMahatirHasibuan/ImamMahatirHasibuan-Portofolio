/**
 * Lightweight inline SVG voxel mark for small brand/UI badges (Navbar, Hero eyebrow, Footer),
 * avoiding reuse of public/assets/minecraft/grass-block.png outside the Projects section.
 */
export default function VoxelBrandMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Top isometric grass face */}
      <polygon points="12,2 21,7 12,12 3,7" fill="#6BB33B" />
      <polygon points="12,2 16.5,4.5 12,7 7.5,4.5" fill="#82CA4B" />
      {/* Left face (grass lip + dirt) */}
      <polygon points="3,7 12,12 12,21 3,16" fill="#7D4F27" />
      <polygon points="3,7 12,12 12,14.8 3,9.8" fill="#5A9336" />
      {/* Right face (darker grass lip + dirt) */}
      <polygon points="21,7 12,12 12,21 21,16" fill="#5F3A1B" />
      <polygon points="21,7 12,12 12,14.8 21,9.8" fill="#467827" />
      {/* Subtle voxel outline */}
      <polygon
        points="12,2 21,7 21,16 12,21 3,16 3,7"
        stroke="#3D2410"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

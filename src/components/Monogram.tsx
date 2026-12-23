import { useId } from 'react';

interface MonogramProps {
  className?: string;
}

const MONOGRAM_M_PATH = `
  M 174 286
  L 318 286
  L 500 638
  L 682 286
  L 826 286
  L 826 303
  C 778 303 758 323 758 370
  L 758 686
  C 758 734 778 754 826 754
  L 826 770
  L 618 770
  L 618 754
  C 664 754 684 734 684 686
  L 684 366
  L 482 755
  L 280 368
  L 280 686
  C 280 734 300 754 348 754
  L 348 770
  L 174 770
  L 174 754
  C 222 754 242 734 242 686
  L 242 370
  C 242 323 222 303 174 303
  Z
`.trim();

const MONOGRAM_T_PATH = `
  M 262 132
  L 738 132
  L 744 250
  L 728 250
  C 716 196 686 168 625 168
  L 539 168
  L 539 795
  C 539 834 560 852 607 852
  L 607 868
  L 393 868
  L 393 852
  C 440 852 461 834 461 795
  L 461 168
  L 375 168
  C 314 168 284 196 272 250
  L 256 250
  Z
`.trim();

export function Monogram({ className = 'w-7 h-7' }: MonogramProps) {
  const uniqueId = useId().replace(/:/g, '');
  const letterMId = `tm-m-${uniqueId}`;
  const maskId = `tm-cut-${uniqueId}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      role="img"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <path id={letterMId} d={MONOGRAM_M_PATH} />
        <mask id={maskId}>
          <rect width="1000" height="1000" fill="#FFFFFF" />
          <use
            href={`#${letterMId}`}
            fill="#000000"
            stroke="#000000"
            strokeWidth="34"
            strokeLinejoin="miter"
            strokeMiterlimit="3"
          />
        </mask>
      </defs>
      <path mask={`url(#${maskId})`} fill="currentColor" d={MONOGRAM_T_PATH} />
      <use href={`#${letterMId}`} fill="currentColor" />
    </svg>
  );
}

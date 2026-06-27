import { FaPlay } from "react-icons/fa";
import windowsLogo from "../../assets/windows.png";
import { HiBars3 } from "react-icons/hi2";
import { CgLoadbarSound } from "react-icons/cg";
import { TbBoomFilled } from "react-icons/tb";
import { useMusicStore } from "../../store/playerStore";
import { IoPauseOutline } from "react-icons/io5";
import { useEffect, useRef, useState} from "react";

export default function MusicController({ name }: { name: string }) {
  const currentIndex = useMusicStore((state) => state.currentIndex);
  const playSong = useMusicStore((s) => s.playSong);
  const pauseSong = useMusicStore((s) => s.pauseSong);
  const resumeSong = useMusicStore((s) => s.resumeSong);
  const nextSong = useMusicStore((s) => s.nextSong);
  const previousSong = useMusicStore((s) => s.previousSong);
  const isPlaying = useMusicStore((s) => s.isPlaying);
  const sound = useMusicStore((s) => s.sound);
  const seekSong = useMusicStore((s) => s.seekSong);
  const duration = useMusicStore((s) => s.duration);
  const setCurrentTime = useMusicStore((s) => s.setCurrentTime);
  const currentTime = useMusicStore((s) => s.currentTime);
  const volume = useMusicStore((s) => s.volume);
  const setVolume = useMusicStore((s) => s.setVolume);
  const [isSeeking, setIsSeeking] = useState(false);
  const hoverStyle =
    "hover:scale-101 hover:brightness-105 hover:cursor-pointer";

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  useEffect(() => {
    const updateProgress = () => {
      if (sound && isPlaying) {
        const currentSeek = sound.seek();

        if (
          typeof currentSeek === "number" &&
          !isSeeking &&
          Math.abs(currentSeek - lastTimeRef.current) > 0.05
        ) {
          lastTimeRef.current = currentSeek;
          setCurrentTime(currentSeek);
        }

        animationRef.current = requestAnimationFrame(updateProgress);
      }
    };

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(updateProgress);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [sound, isPlaying, isSeeking, setCurrentTime]);

  // Handle user pulling or clicking on the progress bar track
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekSong(Number(e.target.value));
  };
  // Format seconds into digital clock readable MM:SS layout structure
  const formatTime = (secs: number) => {
    if (isNaN(secs) || !secs) return "00:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };
  // play pause toggle
  const handlePlayResumeToggle = () => {
    if (isPlaying) {
      pauseSong();
    } else if (currentTime != 0) {
      resumeSong();
    } else {
      playSong(currentIndex);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  const songDuration = formatTime(duration);
  return (
    <div>
      <div className="w-full relative">
        <svg
          width="3092"
          height="915"
          viewBox="0 0 3092 915"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
        >
          <g clip-path="url(#clip0_156_3)">
            <rect width="3092" height="915" fill="white" />

            {/**outer*/}
            <g filter="url(#filter0_d_156_3)">
              <rect
                width="3092"
                height="915"
                rx="161"
                fill="url(#paint0_linear_156_3)"
              />
              <rect
                x="4.5"
                y="4.5"
                width="3083"
                height="906"
                rx="156.5"
                stroke="black"
                stroke-opacity="0.25"
                stroke-width="9"
              />
            </g>

            {/**middle*/}
            <g filter="url(#filter1_d_156_3)" className="relative">
              <rect
                x="48"
                width="3004"
                height="915"
                rx="411"
                fill="url(#paint1_linear_156_3)"
              />
              <rect
                x="51"
                y="3"
                width="2998"
                height="909"
                rx="408"
                stroke="black"
                stroke-opacity="0.49"
                stroke-width="6"
              />
            </g>

            {/** inner */}
            <g filter="url(#filter2_d_156_3)">
              <rect
                x="127"
                y="101"
                width="2866"
                height="670"
                rx="326"
                fill="url(#paint2_linear_156_3)"
                fill-opacity="0.2"
                shape-rendering="crispEdges"
              />
              <rect
                x="129"
                y="103"
                width="2862"
                height="666"
                rx="324"
                stroke="black"
                stroke-opacity="0.37"
                stroke-width="4"
                shape-rendering="crispEdges"
              />
            </g>

            {/** central dialer */}
            <g className={hoverStyle} onClick={() => playSong(currentIndex)}>
              <rect
                x="339"
                y="300"
                width="339"
                height="314"
                rx="157"
                fill="url(#paint3_radial_156_3)"
              />
              <path d="M464 382L594 458.275L464 533V382Z" fill="#2A2640" />
            </g>

            {/**upper dialer */}
            <g
              filter="url(#filter3_d_156_3)"
              className={hoverStyle}
              onClick={handlePlayResumeToggle}
            >
              <mask id="path-8-inside-1_156_3" fill="white">
                <path d="M718.575 223.21C660.331 170.642 584.48 141.848 506.025 142.523C427.57 143.198 352.225 173.294 294.895 226.856L395.509 334.546C425.863 306.187 465.754 290.253 507.293 289.895C548.832 289.538 588.992 304.783 619.83 332.616L718.575 223.21Z" />
              </mask>
              <path
                d="M718.575 223.21C660.331 170.642 584.48 141.848 506.025 142.523C427.57 143.198 352.225 173.294 294.895 226.856L395.509 334.546C425.863 306.187 465.754 290.253 507.293 289.895C548.832 289.538 588.992 304.783 619.83 332.616L718.575 223.21Z"
                fill="url(#paint4_linear_156_3)"
              />
              <path
                d="M718.575 223.21C660.331 170.642 584.48 141.848 506.025 142.523C427.57 143.198 352.225 173.294 294.895 226.856L395.509 334.546C425.863 306.187 465.754 290.253 507.293 289.895C548.832 289.538 588.992 304.783 619.83 332.616L718.575 223.21Z"
                stroke="black"
                stroke-opacity="0.54"
                stroke-width="4"
                mask="url(#path-8-inside-1_156_3)"
              />
              <rect
                x="454"
                y="189"
                width="72.6412"
                height="78"
                fill="#2A2640"
              />
              <rect
                x="464.718"
                y="208.649"
                width="98.8397"
                height="58.3511"
                fill="#2A2640"
              />
            </g>

            {/** right dialer */}
            <g
              filter="url(#filter4_d_156_3)"
              className={hoverStyle}
              onClick={nextSong}
            >
              <mask id="path-9-inside-2_156_3" fill="white">
                <path d="M741.141 665.676C793.734 607.456 822.561 531.617 821.92 453.161C821.279 374.706 791.216 299.349 737.678 241.995L629.945 342.562C658.29 372.928 674.207 412.827 674.547 454.366C674.886 495.905 659.624 536.058 631.778 566.884L741.141 665.676Z" />
              </mask>
              <path
                d="M741.141 665.676C793.734 607.456 822.561 531.617 821.92 453.161C821.279 374.706 791.216 299.349 737.678 241.995L629.945 342.562C658.29 372.928 674.207 412.827 674.547 454.366C674.886 495.905 659.624 536.058 631.778 566.884L741.141 665.676Z"
                fill="url(#paint5_linear_156_3)"
              />
              <path
                d="M741.141 665.676C793.734 607.456 822.561 531.617 821.92 453.161C821.279 374.706 791.216 299.349 737.678 241.995L629.945 342.562C658.29 372.928 674.207 412.827 674.547 454.366C674.886 495.905 659.624 536.058 631.778 566.884L741.141 665.676Z"
                stroke="black"
                stroke-opacity="0.54"
                stroke-width="4"
                mask="url(#path-9-inside-2_156_3)"
              />
              <path d="M714 417L782 456.4L714 495V417Z" fill="#2A2640" />
              <rect x="782" y="417" width="11" height="78" fill="#2A2640" />
            </g>

            {/**bottom dialer */}
            <g
              filter="url(#filter5_d_156_3)"
              className={hoverStyle}
              onClick={pauseSong}
            >
              <mask id="path-10-inside-3_156_3" fill="white">
                <path d="M293.839 683.594C350.92 737.421 426.125 767.865 504.576 768.903C583.027 769.941 659.011 741.498 717.497 689.201L619.259 579.339C588.293 607.028 548.063 622.088 506.526 621.538C464.99 620.988 425.172 604.869 394.95 576.37L293.839 683.594Z" />
              </mask>
              <path
                d="M293.839 683.594C350.92 737.421 426.125 767.865 504.576 768.903C583.027 769.941 659.011 741.498 717.497 689.201L619.259 579.339C588.293 607.028 548.063 622.088 506.526 621.538C464.99 620.988 425.172 604.869 394.95 576.37L293.839 683.594Z"
                fill="url(#paint6_linear_156_3)"
              />
              <path
                d="M293.839 683.594C350.92 737.421 426.125 767.865 504.576 768.903C583.027 769.941 659.011 741.498 717.497 689.201L619.259 579.339C588.293 607.028 548.063 622.088 506.526 621.538C464.99 620.988 425.172 604.869 394.95 576.37L293.839 683.594Z"
                stroke="black"
                stroke-opacity="0.54"
                stroke-width="4"
                mask="url(#path-10-inside-3_156_3)"
              />
              <path
                d="M469 665H548L531.805 744H481.245L469 665Z"
                fill="#2A2640"
              />
            </g>

            {/**left dialer */}
            <g
              filter="url(#filter6_d_156_3)"
              className={hoverStyle}
              onClick={previousSong}
            >
              <mask id="path-11-inside-4_156_3" fill="white">
                <path d="M285.5 236.011C230.463 291.927 198.416 366.462 195.699 444.873C192.982 523.284 219.792 599.859 270.825 659.451L382.765 563.588C355.744 532.036 341.55 491.493 342.988 449.978C344.427 408.462 361.394 368.999 390.534 339.393L285.5 236.011Z" />
              </mask>
              <path
                d="M285.5 236.011C230.463 291.927 198.416 366.462 195.699 444.873C192.982 523.284 219.792 599.859 270.825 659.451L382.765 563.588C355.744 532.036 341.55 491.493 342.988 449.978C344.427 408.462 361.394 368.999 390.534 339.393L285.5 236.011Z"
                fill="url(#paint7_linear_156_3)"
              />
              <path
                d="M285.5 236.011C230.463 291.927 198.416 366.462 195.699 444.873C192.982 523.284 219.792 599.859 270.825 659.451L382.765 563.588C355.744 532.036 341.55 491.493 342.988 449.978C344.427 408.462 361.394 368.999 390.534 339.393L285.5 236.011Z"
                stroke="black"
                stroke-opacity="0.54"
                stroke-width="4"
                mask="url(#path-11-inside-4_156_3)"
              />
              <path d="M320 495L252 455.6L320 417V495Z" fill="#2A2640" />
              <rect
                x="252"
                y="495"
                width="11"
                height="78"
                transform="rotate(180 252 495)"
                fill="#2A2640"
              />
            </g>

            {/** screen */}
            <g>
              <path
                d="M853 242H2728.5C2847.52 242 2944 338.483 2944 457.5C2944 576.517 2847.52 673 2728.5 673H853C853 673 955.865 559.837 955.865 450.525C955.865 341.214 853 242 853 242Z"
                fill="url(#paint8_linear_156_3)"
              />

              <path
                d="M2728.5 248.5C2843.93 248.5 2937.5 342.072 2937.5 457.5C2937.5 572.927 2843.93 666.5 2728.5 666.5H867.073C869.17 663.945 871.564 660.972 874.19 657.617C883.948 645.155 896.958 627.388 909.975 606.151C935.885 563.88 962.365 507.001 962.365 450.525C962.365 393.969 935.825 340.533 909.836 301.658C896.787 282.138 883.745 266.095 873.962 254.927C871.891 252.563 869.965 250.417 868.214 248.5H2728.5Z"
                stroke="black"
                stroke-opacity="0.3"
                stroke-width="13"
              />
            </g>

            {/** top line */}
            <g filter="url(#filter7_d_156_3)">
              <rect
                x="824"
                y="171"
                width="1696"
                height="36"
                rx="18"
                fill="url(#paint9_linear_156_3)"
              />
              <rect
                x="826"
                y="173"
                width="1692"
                height="32"
                rx="16"
                stroke="black"
                stroke-opacity="0.07"
                stroke-width="4"
              />
            </g>

            {/** bottom line */}
            <g filter="url(#filter8_d_156_3)">
              <rect
                x="824"
                y="708"
                width="1696"
                height="36"
                rx="18"
                fill="url(#paint10_linear_156_3)"
              />
              <rect
                x="826"
                y="710"
                width="1692"
                height="32"
                rx="16"
                stroke="black"
                stroke-opacity="0.07"
                stroke-width="4"
              />
            </g>
          </g>
          <defs>
            <filter
              id="filter0_d_156_3"
              x="-31.6"
              y="-31.6"
              width="3155.2"
              height="978.2"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="24"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="3.8" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter1_d_156_3"
              x="19"
              y="-29"
              width="3062"
              height="973"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="22"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="3.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.09 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter2_d_156_3"
              x="111.2"
              y="85.2"
              width="2897.6"
              height="701.6"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="11"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="2.4" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter3_d_156_3"
              x="275.996"
              y="123.611"
              width="461.479"
              height="229.835"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="8"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="5.45" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter4_d_156_3"
              x="611.044"
              y="223.095"
              width="229.786"
              height="461.481"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="8"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="5.45" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter5_d_156_3"
              x="274.939"
              y="557.47"
              width="461.458"
              height="230.36"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="8"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="5.45" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter6_d_156_3"
              x="176.611"
              y="217.111"
              width="232.823"
              height="461.241"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="8"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="5.45" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter7_d_156_3"
              x="815"
              y="162"
              width="1714"
              height="54"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="4"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="2.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <filter
              id="filter8_d_156_3"
              x="815"
              y="699"
              width="1714"
              height="54"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="4"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_156_3"
              />
              <feOffset />
              <feGaussianBlur stdDeviation="2.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_156_3"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_156_3"
                result="shape"
              />
            </filter>
            <linearGradient
              id="paint0_linear_156_3"
              x1="1546"
              y1="0"
              x2="1546"
              y2="915"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#99B4D5" />
              <stop offset="0.149038" stop-color="#EFF5FC" />
              <stop offset="0.610577" stop-color="#B7D1EE" />
              <stop offset="0.870192" stop-color="#79A4D3" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_156_3"
              x1="1550"
              y1="0"
              x2="1550"
              y2="915"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#FDFEF7" />
              <stop offset="0.389423" stop-color="#7A93A2" />
              <stop offset="0.706731" stop-color="#7A93A2" />
              <stop offset="0.850962" stop-color="#78A3D7" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_156_3"
              x1="1560"
              y1="101"
              x2="1560"
              y2="771"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#FDFEFF" />
              <stop offset="0.375" stop-color="#B8B9B9" />
              <stop offset="0.697115" stop-color="#98B7E2" />
              <stop offset="0.855769" stop-color="#87ADDC" />
            </linearGradient>
            <radialGradient
              id="paint3_radial_156_3"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(508.5 457) rotate(90) scale(157 169.5)"
            >
              <stop offset="0.754808" stop-color="#C9D8ED" />
              <stop offset="1" stop-color="#A3A8AE" />
            </radialGradient>
            <linearGradient
              id="paint4_linear_156_3"
              x1="503.535"
              y1="139.854"
              x2="513.907"
              y2="771.588"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.139423" stop-color="#C9D8ED" />
              <stop offset="0.427885" stop-color="#52525B" />
            </linearGradient>
            <linearGradient
              id="paint5_linear_156_3"
              x1="824.589"
              y1="450.672"
              x2="192.852"
              y2="460.769"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.139423" stop-color="#C9D8ED" />
              <stop offset="0.427885" stop-color="#52525B" />
            </linearGradient>
            <linearGradient
              id="paint6_linear_156_3"
              x1="507.007"
              y1="771.625"
              x2="510.435"
              y2="139.816"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.139423" stop-color="#C9D8ED" />
              <stop offset="0.427885" stop-color="#52525B" />
            </linearGradient>
            <linearGradient
              id="paint7_linear_156_3"
              x1="192.925"
              y1="447.246"
              x2="824.516"
              y2="464.196"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.139423" stop-color="#C9D8ED" />
              <stop offset="0.427885" stop-color="#52525B" />
            </linearGradient>
            <linearGradient
              id="paint8_linear_156_3"
              x1="1898.5"
              y1="242"
              x2="1898.5"
              y2="673"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#9AC0ED" />
              <stop offset="0.354232" stop-color="#5496DC" />
              <stop offset="0.629097" stop-color="#449EED" />
              <stop offset="1" stop-color="#74B6F1" />
            </linearGradient>
            <linearGradient
              id="paint9_linear_156_3"
              x1="1672"
              y1="171"
              x2="1672"
              y2="207"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.331731" stop-color="#9DB8DE" />
              <stop offset="0.793269" stop-color="#BFBFBF" />
              <stop offset="0.956731" stop-color="#FBFBFB" />
            </linearGradient>
            <linearGradient
              id="paint10_linear_156_3"
              x1="1672"
              y1="708"
              x2="1672"
              y2="744"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.418269" stop-color="#9DB8DE" />
              <stop offset="0.889423" stop-color="#BFBFBF" />
              <stop offset="0.918269" stop-color="#F1F3F5" />
            </linearGradient>
            <clipPath id="clip0_156_3">
              <rect width="3092" height="915" fill="white" />
            </clipPath>
          </defs>
        </svg>
        <div className="absolute top-[1%] left-[20%] flex flex-nowrap whitespace-nowrap items-center gap-1">
          <img
            src={windowsLogo}
            alt="windowsLogo"
            className="w-3 md:w-5 aspect-square"
          />
          <h2 className="text-[7px] text-black/80 md:text-[10px]">
            Windows Media Player
          </h2>
        </div>
        <div className="absolute top-[28%] left-[32%] w-[60%] h-[45%] text-white">
          <div className="flex w-full items-center justify-between">
            <h2 className="flex items-center gap-1 text-[8px] md:text-[12px] tracking-[3px] font-bold animate-pulse">
              {isPlaying ? <FaPlay /> : <IoPauseOutline />} Playing
            </h2>
            <div className="flex flex-nowrap gap-1 bg-[#2c65a1d3] px-4 rounded-xl w-fit  text-[8px] md:text-[14px] mr-1 mt-1">
              <TbBoomFilled />
              <HiBars3 />
              <CgLoadbarSound />
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-1/2 text-center text-[16px] md:text-[30px] font-bold">
            {songDuration}
          </div>
          <div className="absolute bottom-0 tracking-[2px] text-[8px] md:text-[13px] text-center w-full">
            Artist - {name}
          </div>
        </div>

        <div className="absolute top-1/2 left-[54%] h-[70%] sm:h-[82%] w-[55%] -translate-1/2 flex flex-col gap-20">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onPointerDown={() => setIsSeeking(true)}
            onPointerUp={() => setIsSeeking(false)}
            onPointerCancel={() => setIsSeeking(false)}
            onChange={handleSliderChange}
            className=" flex-1 h-1 w-full opacity-50"
          />
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={volume}
            onChange={handleVolumeChange}
            className=" flex-1 h-2 w-full opacity-50"
          />
        </div>
      </div>
    </div>
  );
}

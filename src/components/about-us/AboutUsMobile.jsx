import Image from "next/image";
import Button from "@/components/common/Button";
import BannerSlider from "@/components/common/BannerSlider";
import { bannerImages } from "@/constants/bannerImages";
import { useRouter } from "next/router";
import StaticHeader from "../common/StaticHeader";


export default function AboutUsMobile() {
  const router = useRouter();
  return (
    <div className="h-full flex flex-col gap-7 w-auto flex-shrink-0 sm:hidden">
      <StaticHeader
        image="/mng/images/about/header-img.jpg"
        alt="About Us Page Header"
        width="100%"
        title="ᠪᠢᠳᠡᠨᠢ ᠲᠤᠬᠠᠢ"
      />
      <div className="max-h-[200px] h-full p-2 flex gap-2">
        <h2
          className="text-[9px] font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠢᠨ᠋ᠯ ᠑᠕᠐ ᠭᠠᠷᠤᠢ ᠤᠯᠤᠰ ᠣᠷᠤᠨ᠂ ᠭᠠᠵᠠᠷ ᠨᠤᠲᠤᠭ ᠲᠤ ᠑᠐ ᠰᠠᠶ᠋ᠢ
          ᢈᠦᠮᠦᠨ ᠢ᠋ ᠡᠩᠨᠡᢉᠡᠨ ᠳ᠋ᠦ ᠪᠡᠨ ᠨᠢᢉᠡᠳᢈᠡᢉᠰᠡᠨ ᠳᠡᠯᠡᢈᠡᠢ ᠳᠠᠶᠠᠭᠠᠷᢈᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ
          ᠬᠠᠮᠠᠭᠠᠯᠠᠭᠴᠢᠳ ᠤ᠋ᠨ ᢈᠥᠳᠡᠯᢉᠡᢉᠡᠨ ᠶᠠᠭᠤᠮ᠎ᠠ᠃
        </h2>
        <p
          className="text-[9px] text-[#848382]"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠡᠷᢈᠡ ᠪᠠᠷᠢᠭᠴᠢᠳ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠡᠷᢈᠡ ᠵᠦᠢ᠂ ᢈᠡᠮ ᢈᠡᠮᠵᠢᠶ᠎ᠡ ᠶ᠋ᠢ ᢈᠦᠨᠳᠦᠳᢈᠡᠳᠡᢉ᠂
          ᠬᠠᠷᠢᠭᠤᠴᠠᠯᠭ᠎ᠠ ᠪᠠᠨ ᢈᠦᠯᠢᠶᠡᠳᠡᢉ᠂ ᠠᠮᠠᠯᠠᠯᠲᠠ ᠳ᠋ᠤ ᠪᠠᠨ ᢈᠦᠷᠳᠡᢉ ᠳᠡᠯᠡᢈᠡᠢ ᠶᠢᠷᠲᠢᠨᠴᠦ
          ᠶ᠋ᠢ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᢉᠡ ᠪᠢᠳᠡ ᠠᠵᠢᠯᠯᠠᠳᠠᠭ᠃ ᠪᠢᠳᠡ ᠠᠯᠢᠪᠠ ᠵᠠᠰᠠᠭ ᠤ᠋ᠨ
          ᠭᠠᠵᠠᠷ᠂ ᠤᠯᠤᠰ ᠲᠥᠷᠦ ᠶ᠋ᠢᠨ ᠦᠵᠡᠯ ᠰᠤᠷᠲᠠᠯ᠂ ᠡᠳ᠋ ᠦ᠋ᠨ ᠵᠠᠰᠠᠭ ᠤ᠋ᠨ ᠠᠰᠢᠭ ᠰᠣᠨᠢᠷᠬᠠᠯ᠂
          ᠱᠠᠰᠢᠨ ᠰᠢᠲᠦᠯᢉᠡ ᠡᠴᠡ ᠠᠩᢉᠢ ᠳ᠋ᠤ ᠪᠡᠶ᠎ᠡ ᠳᠠᠭᠠᠭᠠᠭᠰᠠᠨ᠂ ᠬᠠᠷᠠᠭᠠᠲᠤ ᠪᠤᠰᠤ ᠪᠥᢉᠡᠳ
          ᢉᠡᠰᠢᢉᠦᠳ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠦ᠋ᠨ ᠢ᠋ᠶᠡᠨ ᠬᠠᠨᠳᠢᠪ ᠲᠤᠰᠠᠯᠠᠮᠵᠢ ᠪᠠᠷ ᠰᠠᠩᢈᠦᠵᠢᠳᠡᢉ᠃ ᢈᠦᠮᠦᠰ ᠡᠪ
          ᠰᠠᠨᠠᠭᠠᠨ ᠤ᠋ ᠨᠢᢉᠡᠳᠦᠯ ᠲᠡᠢ᠂ ᢈᠦᠮᠦᠨᠯᠢᢉ ᠡᠨᠡᠷᠢᠩᢉᠦᠢ ᠪᠠᠶᠢᠭᠰᠠᠨ ᠢ᠋ᠶᠠᠷ ᠢᠯᠡᢉᠦᠦ
          ᠰᠠᠶᠢᠬᠠᠨ ᠨᠡᠶᠢᢉᠡᠮ ᠢ᠋ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠵᠤ᠂ ᠥᢉᠡᠷᠡᠴᠢᠯᠡᠵᠦ ᠴᠢᠳᠠᠨ᠎ᠠ ᢉᠡᠳᠡᢉ ᠲᠦ ᠪᠢᠳᠡ
          ᠢᠲᠡᢉᠡᠳᠡᢉ᠃ ᠮᠠᠨ ᠤ᠋ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠶ᠋ᠢᠨ ᢈᠦᠴᠦ ᠪᠣᠯ ᢈᠦᠮᠦᠰ᠃ ᠣᠯᠠᠨ ᢈᠦᠮᠦᠰ ᠰᠢᠳᠤᠷᠭᠤ
          ᠶᠣᠰᠤᠨ ᠤ᠋ ᠲᠥᠯᠦᢉᠡ ᠳᠤᠤᠭᠠᠷᠳᠠᠭ ᠤᠴᠢᠷ ᠠ᠋ᠴᠠ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨᠲ᠋ᠧᠷᠨᠧᠱᠢᠨ᠋ᠯ ᠭᠠᠶᠢᠬᠠᠯᠲᠠᠢ
          ᠠᠮᠵᠢᠯᠲᠠ ᠨᠤᠭᠤᠳ ᠢ᠋ ᠭᠠᠷᠭᠠᠭᠰᠠᠭᠠᠷ ᠢᠷᠡᢉᠰᠡᠨ᠃
        </p>
      </div>
      <div className="max-h-[150px] p-2 bg-[#F1F1F1] flex gap-2">
        <p
          className="text-black font-bold text-[9px]"
          style={{ writingMode: "vertical-lr" }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠪᠣᠯ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠲᠠᠯᠠᠭᠠᠷᢈᠢ ᠳᠠᠭᠤ ᠬᠣᠭᠤᠯᠠᠢ
          ᠶᠤᠮ᠃ ᠪᠢᠳᠡ ᠖᠐ ᠭᠠᠷᠤᠢ ᠵᠢᠯ ᠦ᠋ᠨ ᠲᠤᠷᠰᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ᠂ ᠣᠯᠠᠨ ᠤᠯᠤᠰ
          ᠤ᠋ᠨ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ᠂ ᠰᠲ᠋ᠠᠨ᠋ᠳᠠᠷᠲ ᠤ᠋ᠨ ᠲᠠᠯᠠᠭᠠᠷ
          ᠨᠠᠶᠢᠳᠠᠪᠤᠷᠢᠲᠠᠢ᠂ ᠦᠨᠡᠨ ᠵᠥᠪ ᠮᠡᠳᠡᢉᠡᠯᠡᠯ ᠢ᠋ᠶᠡᠷ ᠳᠡᠯᠡᢈᠡᠢ ᠨᠡᠶᠢᠲᠡ ᢈᠦᠷᢉᠡᠰ ᠢ᠋ᠶᠡᠷ
          ᠢᠷᠡᢉᠰᠡᠨ᠃
        </p>
        <p
          className="text-[9px] text-[#848382]"
          style={{ writingMode: "vertical-lr" }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠨᠢ ᠠᠯᠢᠪᠠ ᠵᠠᠰᠠᠭ ᠤ᠋ᠨ ᠭᠠᠵᠠᠷ᠂ ᠤᠯᠤᠰ ᠲᠥᠷᠦ ᠶ᠋ᠢᠨ ᠦᠵᠡᠯ
          ᠰᠤᠷᠲᠠᠯ᠂ ᠡᠳ᠋ ᠦ᠋ᠨ ᠵᠠᠰᠠᠭ ᠤ᠋ᠨ ᠠᠰᠢᠭ ᠰᠣᠨᠢᠷᠬᠠᠯ᠂ ᠱᠠᠰᠢᠨ ᠰᠢᠲᠦᠯᢉᠡ ᠡᠴᠡ ᠦᠯᠦ
          ᠬᠠᠮᠢᠶᠠᠷᠳᠠᠭ᠃ ᠪᠢᠳᠡ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠰᠤᠳᠤᠯᠭ᠎ᠠ᠂ ᠰᠤᠷᠲᠠᠯᠴᠢᠯᠠᠭᠠᠨ ᠤ᠋ ᠠᠵᠢᠯ
          ᠳ᠋ᠤ ᠵᠣᠷᠢᠭᠤᠯᠵᠤ ᠶᠠᠮᠠᠷ ᠴᠤ ᠵᠠᠰᠠᠭ ᠤ᠋ᠨ ᠭᠠᠵᠠᠷ ᠠ᠋ᠴᠠ ᠰᠠᠩᢈᠦᠵᠢᠯᠲᠡ ᠠᠪᠳᠠᠭ ᠦᢉᠡᠢ ᠪᠠ
          ᠪᠢᠳᠡ ᠬᠤᠪᠢ ᢈᠦᠮᠦᠰ ᠦ᠋ᠨ ᠬᠠᠨᠳᠢᠪ ᠢ᠋ᠶᠠᠷ ᠰᠠᠩᢈᠦᠵᠢᠳᠡᢉ᠃ ᠪᠢᠳᠡᠨ ᠋ ᠴᠣᠷ ᠤ᠋ᠨ ᠭᠠᠭᠴᠠ
          ᠵᠣᠷᠢᠯᠭ᠎ᠠ ᠪᠣᠯ ᢈᠦᠮᠦᠨ ᠪᠦᠷᠢ ᠡᠷᢈᠡ ᠪᠡᠨ ᠡᠳ᠋ᠯᠡᠳᠡᢉ ᠳᠡᠯᠡᢈᠡᠢ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠶ᠋ᠢ ᠪᠤᠢ
          ᠪᠣᠯᠭᠠᠬᠤ ᠶᠤᠮ᠃
        </p>
      </div>
      <div className="min-h-[400px] flex gap-2 p-2 h-full">
        <p
          className="text-[9px] font-bold"
          style={{ writingMode: "vertical-lr" }}
        >
          ᠪᠢᠳᠡ ᢈᠡᠷᢈᠢᠨ ᠥᢉᠡᠷᠡᠴᠢᠯᠡᠯᠲᠡ ᢈᠢᠳᠡᢉ ᠪᠤᠢ?
        </p>
        <div className="h-full grid grid-cols-2 gap-5">
          {aboutItems.map((item) => (
            <div key={item.id} className="flex items-start p-2 max-h-[200px]">
              <Image src={item.image} alt={item.title} width={44} height={4} />
              <h2
                className="font-bold text-[9px]"
                style={{
                  writingMode: "vertical-lr",
                }}
              >
                {item.title}
              </h2>
              <p
                className="text-black font-bold text-[9px]"
                style={{
                  writingMode: "vertical-lr",
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-12 p-4 h-full relative">
        <p
          className="text-[10px] font-bold absolute top-0 mt-3 max-h-[150px]"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨᠲ᠋ᠧᠷᠨᠡᠰᠢᠨᠯ: ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠲᠡᠦᢈᠡᠨ ᠲᠣᠪᠴᠢᠶ᠎ᠠ
        </p>
        <div className="flex justify-center h-full relative p-2">
          {/* Central vertical timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-black transform -translate-x-1/2"></div>

          <div className="flex flex-col h-full gap-8 w-full -mt-3">
            {historyItems.map((h, i) => (
              <div key={i} className="flex relative">
                {/* Milestone dot aligned with date */}
                <div className="absolute left-1/2 top-0 h-2 w-2 bg-black rounded-full transform -translate-x-1/2 z-10"></div>

                {/* Content only on one side - alternating */}
                <div
                  className={`w-full flex -mt-2 ${
                    i % 2 === 0 ? "justify-end pl-8" : "justify-start pr-8"
                  }`}
                >
                  <div className={`w-1/2 flex flex-col gap-2`}>
                  <div className="flex flex-row items-start gap-2 w-full">
                    <p className="text-lg"
                    style={{
                      writingMode: "vertical-lr",
                    }}>
                      {i === 5 ? (
                        <span
                          style={{
                            writingMode: "vertical-lr",
                          }}
                        >
                          ᠥᠨᠦᠳᠦᠷ
                        </span>
                      ) : (
                        h.date
                      )}
                    </p>
                    <p
                      className="text-[6px] flex-1 h-full w-full max-h-[150px] overflow-x-auto"
                      style={{
                        writingMode: "vertical-lr",
                      }}
                    >
                      {h.desc}
                    </p></div>
                    {/* Image under the text */}
                    <div className="relative w-full h-[200px]">
                      <Image
                        src={h.image}
                        alt={`History item ${i + 1}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                    {i < 3 && (
                      <a
                        href="https://www.amnesty.org/en/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 border border-solid border-[#E3E3E3] rounded-[8px] sm:rounded-[10px] w-6 sm:w-[50px] max-h-min whitespace-nowrap py-3 flex items-center justify-center hover:brightness-105 transition-all mx-auto"
                        style={{
                          writingMode: "vertical-lr",
                        }}
                      >
                        <p className="font-bold text-[10px] sm:text-base">
                          ᠳᠡᠯᠭᠡᠷᠡᠩᠭᠦᠢ
                        </p>
                      </a>
                    )}
                    {i === 5 && (
                      <a
                        href="/about/2"
                        className="mt-2 border border-solid border-[#E3E3E3] rounded-[8px] sm:rounded-[10px] w-6 sm:w-[50px] max-h-min whitespace-nowrap py-3 flex items-center justify-center hover:brightness-105 transition-all mx-auto"
                        style={{
                          writingMode: "vertical-lr",
                        }}
                      >
                        <p className="font-bold text-[10px] sm:text-base">
                          ᠳᠡᠯᠭᠡᠷᠡᠩᠭᠦᠢ
                        </p>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-h-[150px] flex justify-center h-full gap-4 py-4 bg-[#F1F1F1]">
        <h2
          className="text-[10px] font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠮᠠᠨ ᠤ᠋ ᢈᠥᠳᠡᠯᢉᠡᢉᠡᠨ ᠳ᠋ᠦ ᠨᠢᢉᠡᠳᠦ᠋ᢉᠡᠷᠡᠢ
        </h2>
        <p
          className="text-[9px] font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠰᠢᠳᠤᠷᠭᠤ ᠪᠤᠰᠤ ᠪᠠᠶᠢᠳᠠᠯ ᠲᠠᠢ ᠲᠡᠮᠡᠴᠡᠵᠦ᠂ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᢈᠦᠮᠦᠨ ᠪᠦᠷᠢ
          ᠡᠳ᠋ᠯᠡᠳᠡᢉ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠶ᠋ᠢ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠬᠤ ᠳ᠋ᠤ ᠲᠤᠰᠠᠯᠠᠭᠠᠷᠠᠢ᠃
        </p>
        <Button
          text={"ᠬᠠᠨᠳᠢᠪ ᠥᢉᢈᠦ"}
          type="primary"
          className="max-h-min whitespace-nowrap"
          onClick={() => router.push("/donate")}
        />
      </div>
    </div>
  );
}

const aboutItems = [
  {
    id: 1,
    title:
      "ᠪᠢᠳᠡ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ ᠢ᠋ ᠲᠠᠰᠤᠯᠤᠨ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᢉᠡ ᠠᠵᠢᠯᠯᠠᠳᠠᠭ",
    body: "ᢈᠦᠮᠦᠰ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠵᠥᠷᠢᠴᠡᢉᠳᠡᠵᠦ ᠪᠠᠶᠢᠭ᠎ᠠ ᠦᠶ᠎ᠡ ᠳ᠋ᠦ ᠡᠮᠨᠧᠰᠲ ᠢ᠋ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠲᠡᠳᠡᠨ ᠦ᠋ ᠨᠥᢈᠦᠴᠡᠯ ᠪᠠᠶᠢᠳᠠᠯ ᠢ᠋ ᠳᠡᠯᠡᢈᠡᠢ ᠨᠡᠶᠢᠲᠡ ᠶ᠋ᠢᠨ ᠠᠩᠬᠠᠷᠤᠯ ᠤ᠋ᠨ ᠲᠥᠪ ᠲᠦ ᠣᠷᠤᠭᠤᠯᠳᠠᠭ᠃  ᠮᠠᠨ ᠤ᠋ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠲᠡᠳᠡᠨ ᠢ᠋ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠤᠯᠠᠳᠠ ᠠᠷᠭ᠎ᠠ ᢈᠡᠮᠵᠢᠶ᠎ᠡ ᠠᠪᠴᠤ ᠠᠵᠢᠯᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus1.png",
  },
  {
    id: 2,
    title:
      "ᠪᠢᠳᠡ ᢉᠡᠮᠲᠦ ᠡᠲᠡᢉᠡᠳ ᠦ᠋ᠳ ᠢ᠋ ᠰᠢᠳᠤᠷᠭᠤ ᠶᠣᠰᠤᠨ ᠤ᠋ ᠡᠮᠦᠨ᠎ᠡ ᠠᠪᠴᠢᠷᠠᠳᠠᠭ",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠡᠰᠢᠨᠯ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ ᠢ᠋ ᠲᠠᠰᠤᠯᠤᠨ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ ᠠᠷᠭ᠎ᠠ ᢈᠡᠮᠵᠢᠶ᠎ᠡ ᠠᠪᠬᠤ ᠶ᠋ᠢ ᠤᠷᠢᠶᠠᠯᠠᠵᠤ᠂ ᠪᠤᠷᠤᠭᠤᠲᠠᠢ ᠡᠲᠡᢉᠡᠳ ᠦ᠋ᠳ ᠢ᠋ ᠰᠢᠳᠤᠷᠭᠤ ᠰᠢᢉᠦᢈᠦ ᠶ᠋ᠢᠨ ᠡᠮᠦᠨ᠎ᠡ ᠠᠪᠴᠢᠷᠠᠬᠤ ᠶ᠋ᠢ ᠤᠷᠢᠶᠠᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus2.png",
  },
  {
    id: 3,
    title:
      "ᠪᠢᠳᠡ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ᠂ ᠪᠣᠳᠤᠯᠭ᠎ᠠ ᠳ᠋ᠤ ᠨᠥᠯᠦᢉᠡᠯᠡᠳᠡᢉ",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᢉᠡᠷ᠎ᠡ ᠪᠡᠷ ᢈᠦᠯᠢᠶᠡᢉᠰᠡᠨ ᠡᢉᠦᠷᢉᠡ ᠪᠡᠨ ᠪᠡᠶᠡᠯᠡᢉᠦᠯᠵᠦ ᠴᠢᠳᠠᠬᠤ ᠦᢉᠡᠢ ᠪᠠᠶᠢᠭ᠎ᠠ ᠤᠯᠤᠰ ᠣᠷᠤᠨ ᠨᠤᠭᠤᠳ ᠢ᠋ ᠲᠣᠳᠤᠷᠬᠠᠶᠢᠯᠠᠵᠤ᠂ ᠱᠠᠭᠠᠷᠳᠠᠯᠭᠠᠲᠠᠢ ᠥᢉᠡᠷᠡᠴᠢᠯᠡᠯᠲᠡ ᠶ᠋ᠢ ᠲᠡᠳᠡᢉᠡᠷ ᠤᠯᠤᠰ ᠣᠷᠤᠨ ᠨᠤᠭᠤᠳ ᢈᠡᠷᠡᢉᠵᠢᢉᠦᠯᢈᠦ ᠶ᠋ᠢ ᠱᠠᠭᠠᠷᠳᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus3.png",
  },
  {
    id: 4,
    title:
      "ᠪᠢᠳᠡ ᠳᠡᠯᠡᢈᠡᠢ ᠳᠠᢈᠢᠨ ᠳ᠋ᠤ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡᠶᠢᠰᠢ ᠪᠡᢈᠢᠵᠢᢉᠦᠯᠳᠡᢉ",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ ᠶ᠋ᠢᠨ ᠴᠣᠭᠤᠷᠬᠠᠢ ᠶ᠋ᠢ ᠢᠯᠡᠷᠡᢉᠦᠯᠵᠦ᠂ ᠰᠢᠨ᠎ᠡ ᠠᠷᠭ᠎ᠠ ᢈᠡᠷᠡᢉᠰᠡᠯ᠂ ᠮᠧᠬᠠᠨᠢᠰᠮ ᠳ᠋ᠤ ᠱᠠᠭᠠᠷᠳᠠᠯᠭᠠᠲᠠᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠵᠢᠷᠤᠮ ᠢ᠋ ᠲᠣᠳᠤᠷᠬᠠᠶᠢᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus4.png",
  },
];

const historyItems = [
  {
    id: 1,
    date: "᠑᠙᠙᠔-᠑᠙᠙᠕",
    image: "/mng/images/internationalhistoryimage1.png",
    desc: "🕯️ ᠯᠣᠨᠳᠤᠨ ᠳᠠᢈᠢ ᠣᠭᠤᠨᠪᠠᠳᠠᠨ ᠢ᠋᠂ ᠠᠮᠡᠷᠢᠻᠠ ᠶ᠋ᠢᠨ ᠡᠶ᠎ᠡ- ᠡᠴᠡ ᠲᠥᠯᠦᢉᠡᠯᠡᢉᠴᠢᠳ ᠮᠣᠩᠭᠣᠯ ᠳ᠋ᠤ ᠢᠷᠡᠵᠦ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠰᠤᠷᠭᠠᠯᠲᠠ ᠶᠠᠪᠤᠭᠤᠯᠬᠤ ᠶ᠋ᠢᠨ ᠰᠠᠴᠤᠤ᠂ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠵᠢᠳᢈᠦᠯᠲᠡᠨ ᠨᠦ᠋ᢉᠦᠳ ᠲᠡᠢ ᠠᠭᠤᠯᠵᠠᠵᠤ ᠠᠩᠬᠠᠨ ᠤ᠋ ᠠᠯᠪᠠᠨ ᠪᠤᠰᠤ ᠪᠦᠯᠦᢉ ᠦ᠋ᠳ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠳᠠᠵᠤ ᠪᠠᠶᠢᠭᠰᠠᠨ ᠪᠣᠯ ᠥᠨᠦᠳᠦᠷ ᠖᠐᠐᠐ ᠭᠠᠷᠤᠢ ᢉᠡᠰᠢᢉᠦᠳ᠂ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠲᠡᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠬᠠᠮᠤᠭ ᠤ᠋ᠨ ᠲᠣᠮᠤ ᢈᠥᠳᠡᠯᢉᠡᢉᠡᠨ ᠪᠣᠯᠵᠤ ᠥᠷᢉᠡᠵᠢᠨ ᠲᠡᠯᠡᢉᠡᠳ ᠪᠠᠶᠢᠨ᠎ᠠ᠃  🕯️ ᠣᠶᠤᠲᠠᠨ ᠵᠠᠯᠠᠭᠤᠴᠤᠳ᠂ ᠪᠠᠭᠰᠢ᠂ ᠬᠠᠤᠯᠢᠴᠢ᠂ ᠡᠮᠡᢉᠲᠡᠢᠢᠴᠦᠳ ᢉᠡᠳ ᠨᠡᠶᠢᢉᠡᠮ ᠦ᠋ᠨ ᠢᠳᠡᠪᢈᠢᠲᠡᠢ ᢉᠡᠰᠢᢉᠦᠳ ᠨᠢᢉᠡᠳᠴᠦ ᠡᢈᠢᠯᠡᠪᠡ᠃  🕯️ «ᠮᠣᠩᠭᠤᠯ ᠤᠯᠤᠰ ᠲᠤ ᠬᠣᠷᠢᠭᠳᠠᠯ ᠤ᠋ᠳ ᠥᠯᠪᠡᠷᠴᠦ ᠦᢈᠦᠵᠦ ᠪᠠᠶᠢᠨ᠎ᠠ» ᠢᠨ᠋ᠳᠧᠻᠰ ASA᠓᠐/᠐᠒/᠙᠕ ᠳ᠋ᠤᠭᠠᠷ ᠪᠦᢈᠦᠢ ᠢᠯᠡᠳᢈᠡᠯ ᠢ᠋ ᠑᠙᠙᠕ ᠣᠨ ᠤ᠋ ᠔ ᠰᠠᠷ᠎ᠠ ᠳ᠋ᠤ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠢᠨ᠋ᠯ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠠ᠋ᠴᠠ ᠭᠠᠷᠭᠠᠵᠤ᠂ ᠳᠡᠯᠡᢈᠡᠢ ᠳᠠᢈᠢᠨ ᠳ᠋ᠤ ᠴᠠᠴᠠᠪᠠ᠃",
  },
  {
    id: 2,
    date: "᠑᠙᠙᠖-᠑᠙᠙᠗",
    image: "/mng/images/internationalhistoryimage2.png",
    desc: "🕯️ ᠣᠶᠤᠲᠠᠨ ᠵᠠᠯᠠᠭᠤᠴᠤᠳ᠂ ᠪᠠᠭᠰᠢ᠂ ᠬᠠᠤᠯᠢᠴᠢᠳ ᠤ᠋ᠨ ᠪᠦᠯᠦᢉ ᠨᠢᢉᠡᠯᠡᠵᠦ ᠮᠣᠩᠭᠣᠯ ᠤ᠋ᠨ ᠦᠨᠳᠦᠰᠦᠨ ᠦ᠋ ᠵᠣᢈᠢᠴᠠᠭᠤᠯᠬᠤ ᠬᠣᠷᠢᠶ᠎ᠠ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠳᠠᠨ ᠠᠯᠪᠠᠨ ᠶᠣᠰᠤᠭᠠᠷ ᠪᠦᠷᠢᠳᢈᠡᢉᠦᠯᠪᠡ᠃  🕯️ ᠪᠠᠶᠢᠩᠭᠤ ᠶ᠋ᠢᠨ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠲᠠᠢ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠡᠷᠡᢉᠦᠦ ᠶ᠋ᠢᠨ ᠰᠢᢉᠦᢈᠦ᠂ ᠦᠨᠳᠦᠰᠦᠨ ᠦ᠋ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠪᠠᠶᠢᠭᠤᠯᠬᠤ ᠶ᠋ᠢ ᠳᠡᠮᠵᠢᠨ᠂ ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ ᠢ᠋ᠶᠠᠨ ᠡᢈᠢᠯᠡᢉᠦᠯᠪᠡ᠃  🕯️ ᠴᠠᠭᠠᠵᠠ ᠪᠠᠷ ᠠᠪᠬᠤ ᠶᠠᠯ᠎ᠠ ᠶ᠋ᠢ ᠬᠠᠯᠠᠬᠤ᠂ ᠳᠦᠷᠪᠡᢉᠰᠡᠳ ᠦ᠋ᠨ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ᠂ ᠦᠵᠡᠯ ᠰᠠᠨᠠᠭᠠᠨ ᠤ᠋ ᠬᠣᠷᠢᠭᠳᠠᠯ ᠤ᠋ᠳ ᠢ᠋ ᠰᠤᠯᠠᠯᠠᠭᠤᠯᠬᠤ᠂ ᠣᠶᠤᠲᠠᠨ᠂ ᠵᠠᠯᠠᠭᠤᠰ ᠨᠢ ᠨᠡᠶᠢᢉᠡᠮ ᠳ᠋ᠦ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠮᠡᠳᠡᠯᢉᠡ ᠣᠯᠭᠤᠬᠤ ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠶ᠋ᠢ ᠥᠷᢉᠡᠨ ᠢ᠋ᠶᠡᠷ ᠵᠣᢈᠢᠶᠠᠨ ᠪᠠᠶᠢᠭᠤᠯᠵᠤ ᠪᠠᠶᠢᠪᠠ᠃  🕯️ ᠳᠡᠯᠡᢈᠡᠢ ᠳᠠᢈᠢᠨ ᠳᠠᢈᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠨᠥᢈᠦᠴᠡᠯ ᠪᠠᠶᠢᠳᠠᠯ ᠤ᠋ᠨ ᠲᠣᠶᠢᠮᠤ ᠶ᠋ᠢ ᠠᠭᠤᠯᠬᠤ “THE WIRE” ᠰᠡᠳᢈᠦᠯ ᠢ᠋ ᠡᠷᢈᠢᠯᠡᠨ ᠭᠠᠷᠭᠠᠵᠤ᠂ ᠬᠠᠤᠯᠢ ᠵᠦᠢ ᠶ᠋ᠢᠨ ᠶᠠᠮᠤᠨ ᠠ᠋ᠴᠠ ᢉᠡᠷᠡᠴᠢᠯᠡᢉᠡ ᠪᠡᠨ ᠭᠠᠷᠳᠠᠪᠠ᠃  «The Wire» ᠰᠣᠨᠢᠨ ᠪᠢᠴᠢᢉ ᠨᠢ ᠒᠐᠐᠙ ᠣᠨ ᠠ᠋ᠴᠠ ᠡᢈᠢᠯᠡᠨ ᠒ ᠰᠠᠷ᠎ᠠ ᠲᠤᠲᠤᠮ ᠤ᠋ᠨ ᠰᠡᠳᢈᠦᠯ ᠪᠣᠯᠵᠤ ᠮᠥᠨ Livewire ᢈᠡᠮᠡᢈᠦ ᠪᠯᠣᠭ ᠢ᠋ ᢈᠥᠲᠦᠯᠵᠦ ᠡᢈᠢᠯᠡᠪᠡ᠃",
  },
  {
    id: 3,
    date: "᠑᠙᠙᠘-᠒᠐᠐᠐",
    image: "/mng/images/internationalhistoryimage3.png",
    desc: "🕯️ ᠳᠡᠯᠡᢈᠡᠢ ᠶ᠋ᠢᠨ ᠲᠣᠮᠤ ᠨᠣᠮ ᠠᠶᠠᠨ ᠳ᠋ᠤ ᠣᠷᠤᠯᠴᠠᠵᠤ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠶᠡᠷᠦᠩᢈᠡᠶᠢᠯᠡᢉᠴᠢ ᠨ‍᠂ ᠪᠠᠭᠠᠪᠠᠨᠳᠢ᠂ ᠶᠡᠷᠦᠩᢈᠡᠢ ᠰᠠᠶᠢᠳ ᠴ‍᠂ ᠡᠯᠪᠡᢉᠳᠣᠷᠵᠢ ᠪᠣᠯᠤᠨ ᠴᠠᠭᠳᠠᠭ᠎ᠠ᠂ ᠴᠡᠷᠢᢉ᠂ ᠣᠶᠤᠲᠠᠨ ᠵᠠᠯᠠᠭᠤᠰ᠂ ᠪᠠᠭᠰᠢ᠂ ᢈᠥᠳᠡᢉᠡ ᠣᠷᠤᠨ ᠨᠤᠲᠤᠭ ᠳ᠋ᠠᢈᠢ ᠮᠠᠯᠴᠢᠳ᠂ ᠢᠷᢉᠡᠳ ᢉᠡᠳ ᠒᠐᠐᠂᠐᠐᠐ ᠭᠠᠷᠤᠢ ᢈᠦᠮᠦᠨ ᠡᠴᠡ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠳ᠋ᠤ ᠬᠤᠪᠢ ᠨᠡᠮᠡᠷᠢ ᠪᠡᠨ ᠣᠷᠤᠭᠤᠯᠤᠨ᠎ᠠ ᢉᠡᠰᠡᠨ ᠠᠮᠠᠯᠠᠯᠲᠠ ᠶ᠋ᠢ ᠠᠪᠤᠪᠠ᠃  🕯️ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᢉᠦᢈᠦ ᠶ᠋ᠢᠨ ᠡᠰᠡᠷᢉᠦ ᠻᠣᠨ᠋ᠸᠧᠨ᠋ᠼ ᠲᠤ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ ᠢ᠋ ᠨᠢᢉᠡᠳᠴᠦ ᠣᠷᠤᠭᠤᠯᠬᠤ᠂ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᢉᠦᢈᠦ ᠲᠡᠢ ᠲᠡᠮᠡᠴᠡᢈᠦ ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ ᠢ᠋ᠶᠠᠨ ᠡᢈᠢᠯᠡᢉᠦᠯᠵᠦ ᠪᠠᠶᠢᠭᠰᠠᠨ ᠪᠣᠯ ᠡᠳᠦᢉᠡ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ ᠣᠯᠠᠨ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᠡᠷᠡᢉᠦᠦ ᠶ᠋ᠢᠨ ᠰᠢᢉᠦᢈᠦ ᠶ᠋ᠢᠨ ᠷᠣᠮᠠ ᠶ᠋ᠢᠨ ᠳᠦᠷᠢᠮ ᠳ᠋ᠦ ᠨᠢᢉᠡᠳᠴᠦ ᠣᠷᠤᠭᠰᠠᠨ ᠖᠐ ᠳ᠋ᠠᢈᠢ ᠤᠯᠤᠰ ᠪᠣᠯᠤᠭᠰᠠᠨ ᠪᠠᠶᠢᠨ᠎ᠠ᠃",
  },
  {
    id: 4,
    date: "᠒᠐᠐᠑-᠒᠐᠐᠔",
    image: "/mng/images/internationalhistoryimage4.png",
    desc: "🕯️ ᠦᠨᠳᠦᠰᠦᠨ ᠦ᠋ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠪᠣᠯᠬᠤ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠦᠨᠳᠦᠰᠦᠨ ᠦ᠋ ᠻᠣᠮᠢᠰᠰ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠳᠠᠪᠠ᠃  ᠮᠣᠩᠭᠣᠯ ᠤ᠋ᠨ ᠡᠮᠨᠧᠰᠲ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠢᠨ᠋ᠯ ᠻᠣᠮᠢᠰᠰ ᠤ᠋ᠨ ᠳᠡᠷᢉᠡᠳᠡᢈᠢ ᠠᠯᠪᠠᠨ ᠪᠤᠰᠤ ᠵᠥᠪᠯᠡᠯ ᠦ᠋ᠨ ᢉᠡᠰᠢᢉᠦᠨ ᠪᠣᠯᠪᠠ᠃  ᠮᠣᠩᠭᠤᠯ ᠤᠯᠤᠰ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᢉᠦᢈᠦ ᠶ᠋ᠢᠨ ᠡᠰᠡᠷᢉᠦ ᠻᠣᠨᠸᠧᠨᠼ-ᠳ‍ ᠨᠢᢉᠡᠳᠦᠨ ᠣᠷᠤᠭᠰᠠᠨ ᠢ᠋ᠶᠠᠷ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᢉᠦᢈᠦ ᠶᠠᠪᠤᠳᠠᠯ ᠢ᠋ ᢉᠡᠮᠲᠦ ᢈᠡᠷᠡᢉ ᢉᠡᠵᠦ ᠦᠵᠡᠨ ᠬᠠᠤᠯᠢ ᠰᠠᢈᠢᠭᠤᠯᠬᠤ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠶ᠋ᠢᠨ ᠠᠵᠢᠯᠲᠠᠨ ᠨᠤᠭᠤᠳ ᠲᠤ ᠵᠣᠷᠢᠭᠤᠯᠤᠭᠰᠠᠨ ᠰᠤᠷᠭᠠᠯᠲᠠ ᠥᠷᢉᠡᠨ ᢈᠦᠷᠢᠶ ᠡᠨ ᠳ᠋ᠦ ᠵᠣᢈᠢᠶᠠᠨ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠳᠠᠪᠠ᠃  🕯️ ᠶᠡᠷᠦᠩᢈᠡᠢ ᠪᠣᠯᠪᠠᠰᠤᠷᠠᠯ ᠤ᠋ᠨ ᠰᠤᠷᠭᠠᠭᠤᠯᠢ ᠨᠤᠭᠤᠳ ᠲᠤ ᠲᠡᠳᠦᠢ ᠦᢉᠡᠢ ᠶᠡᢈᠡ ᠳᠡᢉᠡᠳᠦ ᠰᠤᠷᠭᠠᠭᠤᠯᠢ ᠶ᠋ᠢᠨ ᢈᠢᠴᠢᠶᠡᠯ ᠦ᠋ᠨ ᢈᠥᠲᠦᠯᠪᠦᠷᠢ ᠳ᠋ᠦ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠪᠣᠯᠪᠠᠰᠤᠷᠠᠯ ᠢ᠋ ᠣᠷᠤᠭᠤᠯᠬᠤ ᠶᠡᢈᠡ ᠠᠶᠠᠨ ᠥᠷᠨᠢᠪᠡ᠃  🕯️ ᠡᠮᠡᢉᠲᠡᠶᠢᠴᠦᠳ ᠢ᠋ ᢈᠦᠴᠦᠷᢈᠡᠶᠢᠯᠡᠯ ᠦ᠋ᠨ ᠡᠰᠡᠷᢉᠦ ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ ᠢ᠋ ᠡᢈᠢᠯᠡᢉᠦᠯᠪᠡ᠃",
  },
  {
    id: 5,
    date: "᠒᠐᠐᠔-᠒᠐᠐᠘",
    image: "/mng/images/internationalhistoryimage5.png",
    desc: "🕯️ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠦᠶᠢᠯᠡᠰ ᠲᠦ ᠵᠠᠯᠠᠭᠤᠰ ᠢ᠋ ᠲᠠᠲᠠᠨ ᠣᠷᠤᠯᠴᠠᠭᠤᠯᠬᠤ ᠵᠠᠯᠠᠭᠤᠴᠤᠤᠯ ᠤ᠋ᠨ ᠰᠲ᠋ᠷᠠᠲ᠋ᠧᢉᠢ ᠶ᠋ᠢ ᠪᠣᠯᠪᠠᠰᠤᠷᠠᠭᠤᠯᠤᠨ ᠭᠠᠷᠭᠠᠵᠤ᠂ «ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠢ᠋ᠶᠡᠨ ᠲᠥᠯᠦᢉᠡ ᠱᠤᠤᢉᠢᠴᠠᠭᠠᠶ᠎ᠠ» ᠵᠠᠳᠠᠭᠠᠢ ᠲᠣᠭᠯᠠᠯᠲᠠ ᠶ᠋ᠢ ᠵᠢᠯ ᠪᠦᠷᠢ ᠵᠣᢈᠢᠶᠠᠨ ᠶᠠᠪᠤᠭᠤᠯᠳᠠᠭ ᠪᠣᠯᠪᠠ᠃  ᠡᠨᠡ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠶ᠋ᠢ ᠳᠡᠮᠵᠢᢉᠰᠡᠨ ᠵᠠᠯᠠᠭᠤᠴᠤᠳ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠢ᠋ᠶᠡᠨ ᠲᠥᠯᠦᢉᠡ ᠭᠠᠷ ᠢ᠋ᠶᠠᠨ ᠡᠷᢉᠦᠴᠡᢉ ᠢ᠋ᠶᠡᠨ ᠠᠶᠠᠨ ᠥᠷᠨᠢᢉᠦᠯᠵᠦ ᠵᠠᠳᠠᠭᠠᠢ ᠲᠣᠭᠯᠠᠯᠲᠠ «ᠡᠷᢈᠡ ᠴᠢᠯᠦᢉᠡᠨ ᠦ᠋ ᠫᠠᠷᠠᠳ» ᠪᠣᠯᠤᠨ ᠥᠷᢉᠡᠵᠢᠪᠡ᠃  🕯️ ᠮᠣᠩᠭᠣᠯ ᠤ᠋ᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨᠲ᠋ᠧᠷᠨᠡᠰᠢᠨᠯ ᠪᠦᠲᠦᠴᠡ ᠶ᠋ᠢᠨ ᠡᠷᢈᠡ ᠪᠡᠨ ᠠᠯᠪᠠᠨ ᠶᠣᠰᠤᠭᠠᠷ ᠪᠠᠲᠤᠯᠠᠭᠠᠵᠢᠭᠤᠯᠪᠠ᠃  🕯️ ᠣᠭᠤᠨᠪᠳ᠋ᠩ- ᠤ᠋ᠨ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠰᠢᠨᠵᠢᢉᠡᠴᠢ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ ᠲᠤ ᠠᠶᠢᠯᠴᠢᠯᠠᠪᠠ᠃  🕯️ ᠵᠡᠪᠰᠡᢉ ᠦ᠋ᠨ ᠬᠤᠳᠠᠯᠳᠤᠭᠠᠨ ᠤ᠋ ᢉᠡᠷ᠎ᠡ ᠲᠡᠢ ᠪᠣᠯᠬᠤ ᠶ᠋ᠢ ᠳᠡᠮᠵᠢᢉᠰᠡᠨ «ᠵᠡᠪᠰᠡᢉ ᠦ᠋ᠨ ᢈᠢᠨᠠᠯᠲᠠ» ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ ᠢ᠋ᠶᠠᠨ ᠡᢈᠢᠯᠡᢉᠦᠯᠪᠡ᠃",
  },
  {
    id: 6,
    date: "ᠥᠨᠦᠳᠦᠷ",
    image: "/mng/images/internationalhistoryimage6.png",
    desc: "🕯️ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ ᠤ᠋ᠨ ᢈᠡᠮᠵᠢᠶᠡᠨ ᠳ᠋ᠦ ᠑᠐᠂᠐᠐᠐ ᠭᠠᠷᠤᠢ ᢉᠡᠰᠢᢉᠦᠨ᠂ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠲᠡᠢ᠂ ᠨᠡᠶᠢᠰᠯᠡᠯ ᠪᠣᠯᠤᠨ ᠣᠷᠤᠨ ᠨᠤᠲᠤᠭ ᠤ᠋ᠨ᠂ ᠮᠡᠷᢉᠡᠵᠢᠯ᠂ ᠰᠣᠨᠢᠷᠬᠠᠯ ᠤ᠋ᠨ ᠒᠕ ᠪᠦᠯᠦᢉ ᠲᠡᠢ᠃  ᠮᠣᠩᠭᠣᠯ ᠤ᠋ᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠰᠢᠨ᠋ᠯ ᠨᠢ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠶ᠋ᠢᠨ ᠪᠣᠯᠪᠠᠰᠤᠷᠠᠯ᠂ ᠦᠵᠡᠯ ᠪᠣᠳᠤᠯ ᠢ᠋ᠶᠠᠨ ᠢᠯᠡᠷᢈᠡᠶᠢᠯᠡᢈᠦ ᠡᠷᢈᠡ ᠴᠢᠯᠦᢉᠡ᠂ ᠡᠳ᠋ ᠦ᠋ᠨ ᠵᠠᠰᠠᠭ᠂ ᠨᠡᠶᠢᢉᠡᠮ᠂ ᠰᠣᠶᠤᠯ ᠤ᠋ᠨ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᢉᠡ᠂ ᢈᠦᠮᠦᠨ ᠦ᠋ ᠡᠷᢈᠡ ᠬᠠᠮᠠᠭᠠᠯᠠᠭᠴᠢ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ᠂ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᢉᠦᢈᠦ ᠶ᠋ᠢ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ᠂ ᠡᠷᠦᠰᠳᠡᠯ ᠳ᠋ᠦ ᠪᠤᠢ ᢈᠦᠮᠦᠰ ᠢ᠋ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭᠠᠨ ᠠ᠋ᠴᠠ ᠡᢈᠢᠯᠡᢉᠦᠯᠦᢉᠡᠳ᠂ ᠢᠯᠭᠠᠪᠤᠷᠢᠯᠠᠨ ᠭᠠᠳᠠᠭᠤᠷᠬᠠᠯᠲᠠ ᠲᠠᠢ ᠲᠡᠮᠡᠴᠡᢈᠦ᠂ ᠳᠦᠷᠪᠡᢉᠰᠡᠳ ᠪᠣᠯᠤᠨ ᠴᠠᠭᠠᠴᠢᠳ ᠤ᠋ᠨ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠵᠤ᠂ ᠡᠷᢈᠡ ᠶ᠋ᠢ ᠨᠢ ᠪᠠᠲᠤᠯᠠᠭᠠᠵᠢᠭᠤᠯᠬᠤ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᢉᠡ ᠠᠵᠢᠯᠯᠠᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ᠃",
  },
];

import Button from "@/components/common/Button";
import SectionTitle from "@/components/common/SectionTitle";
import StaticHeader from "@/components/common/StaticHeader";
import Image from "next/image";
import { useRouter } from "next/router";


export default function AboutUsDesktop() {
  const router = useRouter();
  return (
    <div className="h-full hidden sm:flex gap-20 w-auto flex-shrink-0">
      <StaticHeader
        image="/mng/images/about/header-img.jpg"
        alt="About Us Page Header"
        width="90rem"
        title="ᠪᠢᠳᠡᠨᠢ ᠲᠤᠬᠠᠢ"
      />
      <div className="h-full p-4 flex gap-10">
        <h2
          className="text-2xl font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠑᠕᠐ ᠭᠠᠷᠤᠢ ᠤᠯᠤᠰ ᠣᠷᠤᠨ᠂ ᠭᠠᠵᠠᠷ ᠨᠤᠲᠤᠭ ᠲᠤ ᠑᠐ ᠰᠠᠶ᠋ᠢ ᠬᠦᠮᠦᠨ  ᠵ ᠡᠩᠨᠡᢉᠡᠨ ᠳ᠋ᠦ ᠪᠡᠨ ᠨᠢᠭᠡᠳᠬᠡᠭᠰᠡᠨ ᠳᠡᠯᠡᠬᠡᠢ ᠳᠠᠶᠠᠭᠠᠷᠬᠢ  ᠬᠦᠮᠦᠨ ᠦ᠎ ᠎᠎᠎ ᠡᠷᠬᠡ ᠬᠠᠮᠠᠭᠠᠯᠠᠭᠴᠢᠳ ᠤᠨ ᠬᠥᠳᠡᠯᠭᠡᠭᠡᠨ ᠶᠤᠮ᠃
        </h2>
        <p
          className="text-sm font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠡᠷᠬᠡ ᠪᠠᠷᠢᠭᠴᠢᠳ ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨ ᠡᠷᠬᠡ  ᠵᠦᠢ᠂ ᠬᠡᠮ ᠬᠡᠮᠵᠢᠶ ᠡ ᠶ᠋ᠢ ᠬᠦᠨᠳᠦᠳᠭᠡᠳᠡᠭ᠂ ᠬᠠᠷᠢᠭᠤᠴᠠᠯᠭ᠎ᠠ ᠪᠠᠨ ᠬᠦᠯᠢᠶᠡᠳᠡᠭ᠂ ᠠᠮᠠᠯᠠᠯᠲᠠ  ᠳᠠᠭᠠᠨ  ᠬᠦᠷᠡᠳᠡᠭ  ᠳᠡᠯᠡᠬᠡᠢ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠶ᠋ᠢ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠦᠯᠦᠭᠡ  ᠪᠢᠳᠡ ᠠᠵᠢᠯᠯᠠᠳᠠᠭ᠃
          <br />
          ᠪᠢᠳᠡ ᠠᠯᠢᠪᠠ ᠵᠠᠰᠠᠭ  ᠤᠨ ᠭᠠᠵᠠᠷ᠂ ᠤᠯᠤᠰ ᠲᠥᠷᠦ ᠶ᠋ᠢᠨ ᠦᠵᠡᠯ ᠰᠤᠷᠲᠠᠯ᠂ ᠡᠳ᠋  ᠦᠨ  ᠵᠠᠰᠠᠭ  ᠤᠨ  ᠠᠰᠢᠭ ᠰᠣᠨᠢᠷᠬᠠᠯ᠂ ᠱᠠᠰᠢᠨ ᠰᠢᠲᠦᠯᠭᠡ ᠡᠴᠡ ᠠᠩᢉᠢ ᠳ᠋ᠤ ᠪᠡᠶ᠎ᠡ ᠳᠠᠭᠠᠭᠠᠭᠰᠠᠨ᠂ ᠬᠠᠷᠠᠭᠠᠲᠤ ᠪᠤᠰᠤ ᠪᠦᠭᠡᠳ  ᠭᠢᠰᠢᠭᠦᠳ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ  ᠤᠨ ᠵᠢᠡᠨ ᠬᠠᠨᠳᠢᠪ ᠲᠤᠰᠠᠯᠠᠮᠵᠢ ᠪᠠᠷ ᠰᠠᠩᠬᠦᠦᠵᠢᠳᠡᠭ᠌᠃
          <br />
          ᠬᠦᠮᠦᠰ ᠡᠪ ᠰᠠᠨᠠᠭᠠᠨ  ᠤ ᠨᠢᠭᠡᠳᠦᠯ ᠲᠡᠢ᠂ ᠬᠦᠮᠦᠨᠯᠢᠭ ᠡᠨᠡᠷᠢᠩᢉᠦᠢ ᠪᠠᠶᠢᠭᠰᠠᠨ ᠵᠢᠡᠷ  ᠢᠯᠡᢉᠦᠦ ᠰᠠᠶᠢᠬᠠᠨ ᠨᠡᠢᠭᠡᠮ ᠵᠢ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠵᠤ᠂ ᠦᠭᠡᠷᠡᠴᠢᠯᠡᠵᠦ ᠴᠢᠳᠠᠨ᠎ᠠ ᠭᠡᠳᠡᠭ  ᠲᠦ ᠪᠢᠳᠡ ᠢᠲᠡᠭᠡᠳᠡᠭ᠃
          <br />
          ᠮᠠᠨ ᠤ  ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠶ᠋ᠢᠨ ᠬᠦᠴᠦ  ᠪᠣᠯ ᠬᠦᠮᠦᠰ᠃ ᠣᠯᠠᠨ ᠬᠦᠮᠦᠰ ᠰᠢᠳᠤᠷᠭᠤ ᠶᠣᠰᠤᠨ  ᠤ ᠲᠦᠯᠦᠭᠡ ᠳᠠᠭᠤᠷᠠᠳᠠᠭ  ᠤᠴᠢᠷ  ᠡᠴᠡ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠭᠠᠶᠢᠬᠠᠯᠲᠠᠢ ᠠᠮᠵᠢᠯᠲᠠ ᠨᠤᠭᠤᠳ  ᠵ ᠭᠠᠷᠭᠠᠭᠰᠠᠭᠠᠷ ᠢᠷᠡᢉᠰᠡᠨ᠃
        </p>
      </div>
      <div className="min-w-[20rem] py-4 px-14 bg-[#F1F1F1] flex gap-7">
        <p
          className="text-black font-bold text-2xl"
          style={{ writingMode: "vertical-lr" }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠪᠣᠯ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ  ᠵᠢᠨ  ᠲᠠᠯᠠᠭᠠᠷᠬᠢ ᠳᠠᠭᠤᠤ ᠬᠣᠭᠤᠯᠠᠢ ᠶᠤᠮ᠃  ᠪᠢᠳᠡ ᠖᠐ ᠭᠠᠷᠤᠢ ᠵᠢᠯ  ᠤᠨ  ᠲᠤᠷᠰᠢ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ᠂ ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ᠂ ᠰᠲ᠋ᠠᠨ᠋ᠳᠠᠷᠲ  ᠤᠨ ᠲᠠᠯᠠᠭᠠᠷ ᠨᠠᠶᠢᠳᠠᠪᠤᠷᠢᠲᠠᠢ᠂ ᠦᠨᠡᠨ ᠵᠥᠪ ᠮᠡᠳᠡᠭᠡᠯᠡᠯ ᠵᠢᠡᠷ  ᠳᠡᠯᠡᠬᠡᠢ ᠨᠡᠶᠢᠲᠡ ᠳ᠋ᠦ ᠬᠦᠷᠭᠡᠭᠰᠡᠭᠡᠷ ᠢᠷᠡᢉᠰᠡᠨ᠃
        </p>
        <p
          className="font-bold text-sm"
          style={{ writingMode: "vertical-lr" }}
        >
          ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠨᠢ ᠠᠯᠢᠪᠠ ᠵᠠᠰᠠᠭ  ᠤᠨ ᠭᠠᠵᠠᠷ᠂ ᠤᠯᠤᠰ ᠲᠥᠷᠦ ᠶ᠋ᠢᠨ ᠦᠵᠡᠯ ᠰᠤᠷᠲᠠᠯ᠂ ᠡᠳ᠋  ᠤᠨ ᠵᠠᠰᠠᠭ  ᠤᠨ ᠠᠰᠢᠭ ᠰᠣᠨᠢᠷᠬᠠᠯ᠂ ᠱᠠᠰᠢᠨ ᠰᠢᠲᠦᠯᠭᠡ ᠡᠴᠡ ᠦᠯᠦ ᠬᠠᠮᠢᠶᠠᠷᠳᠠᠭ᠃  ᠪᠢᠳᠡ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠰᠤᠳᠤᠯᠭ᠎ᠠ᠂ ᠰᠤᠷᠲᠠᠯᠴᠢᠯᠠᠭᠠᠨ  ᠦ ᠠᠵᠢᠯ ᠳ᠋ᠤ ᠵᠣᠷᠢᠭᠤᠯᠵᠤ ᠶᠠᠮᠪᠠᠷ ᠴᠤ ᠵᠠᠰᠠᠭ  ᠤᠨ ᠭᠠᠵᠠᠷ  ᠡᠴᠡ ᠰᠠᠩᠬᠦᠦᠵᠢᠯᠲᠡ ᠠᠪᠳᠠᠭ ᠦᢉᠡᠢ ᠪᠠ ᠪᠢᠳᠡ ᠬᠤᠪᠢ ᠬᠦᠮᠦᠰ  ᠤᠨ ᠬᠠᠨᠳᠢᠪ ᠵᠢᠡᠷ  ᠰᠠᠩᠬᠦᠦᠵᠢᠳᠡᠡᠡ᠋᠃
          <br />
          ᠪᠢᠳᠡ ᠦ  ᠴᠤᠷᠢ  ᠤᠨ ᠭᠠᠭᠴᠠ ᠵᠣᠷᠢᠯᠭ᠎ᠠ ᠪᠣᠯ ᠬᠦᠮᠦᠨ ᠪᠦᠷᠢ ᠡᠷᠬᠡ ᠪᠡᠨ ᠡᠳᠡᠯᠳᠡᠭ ᠳᠡᠯᠡᠬᠡᠢ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠶ᠋ᠢ ᠪᠤᠢ ᠪᠣᠯᠭᠠᠬᠤ ᠶᠤᠮ᠃
        </p>
      </div>
      <div className="flex gap-12 p-4 h-full max-h-screen">
        <SectionTitle title={"ᠪᠢᠳᠡ ᠬᠡᠷᠬᠡᠨ ᠥᢉᠡᠷᠡᠴᠢᠯᠡᠯᠲᠡ ᠬᠢᠳᠡᠭ ᠪᠤᠢ?"} />
        <div className="h-full grid grid-cols-2 grid-rows-2 gap-12 mr-20">
          {aboutItems.map((item) => (
            <div key={item.id} className="flex items-start p-5 gap-4">
              <Image src={item.image} alt={item.title} width={80} height={80} />
              <h2
                className="font-bold text-xl h-full overflow-hidden"
                style={{
                  writingMode: "vertical-lr",
                }}
              >
                {item.title}
              </h2>
              <p
                className="text-black font-bold text-sm h-full overflow-hidden"
                style={{
                  writingMode: "vertical-lr",
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <div className="flex gap-12">
          <SectionTitle
            title={"ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ: ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨ ᠲᠡᠦᠬᠡᠨ ᠲᠣᠪᠴᠢᠶ᠎ᠠ"}
          />
          <div className="flex h-full">
            {historyItems.map((h, i) => (
              <div key={i} className="flex flex-col">
                <div
                  className={`h-1/2 flex px-16 text-sm justify-center ${
                    i % 2 === 0 ? "items-end" : "items-start"
                  } ${i % 2 === 1 ? "order-last" : ""}`}
                  style={{
                    writingMode: "vertical-lr",
                  }}
                >
                    {h.desc}
                </div>
                <div className="relative my-5">
                  <div className="w-full h-[1px] bg-black"></div>
                  <div className="h-4 w-4 bg-black rounded-full absolute -top-2 left-1/2 -translate-x-1/2"></div>
                </div>
                <div
                  className={`h-1/2 flex flex-row justify-center gap-3 px-16 items-center ${
                    i % 2 === 0 ? "justify-start" : "justify-end"
                  } ${i % 2 === 1 ? "order-first" : ""}`}
                >
                  <h2 className="text-2xl text-start font-bold"
                      style={{
                        writingMode: "vertical-lr",
                      }}  
                  >
                    {i === 5 ? (
                      <span>
                        ᠥᠨᠦᠳᠦᠷ
                      </span>
                    ) : (
                      h.date
                    )}
                  </h2>
                  <div className="relative max-w-[230px] w-[230px] h-[300px]">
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
                      className="mt-2 border border-solid border-[#E3E3E3] rounded-[8px] sm:rounded-[10px] w-6 sm:w-[50px] max-h-min whitespace-nowrap py-3 flex items-center justify-center hover:brightness-105 transition-all"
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
                      className="mt-2 border border-solid border-[#E3E3E3] rounded-[8px] sm:rounded-[10px] w-6 sm:w-[50px] max-h-min whitespace-nowrap py-3 flex items-center justify-center hover:brightness-105 transition-all"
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
            ))}
          </div>
        </div>
      </div>
      <div className="flex h-full gap-7 px-14 py-4 bg-[#F1F1F1]">
        <h2
          className="text-2xl font-bold"
          style={{
            writingMode: "vertical-lr",
          }}
        >
          ᠮᠠᠨ ᠤ᠋ ᢈᠥᠳᠡᠯᢉᠡᢉᠡᠨ ᠳ᠋ᠦ ᠨᠢᢉᠡᠳᠦ᠋ᢉᠡᠷᠡᠢ
        </h2>
        <p
          className="text-sm"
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
      "ᠪᠢᠳᠡ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ  ᠵ ᠲᠠᠰᠤᠯᠤᠨ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ ᠶ᠋ᠢᠨ ᠳᠦᠯᠦᠭᠡ  ᠠᠵᠢᠯᠯᠠᠳᠠᠭ",
    body: "ᠬᠦᠮᠦᠰ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠭᠡ ᠵᠥᠷᠢᠴᠡᢉᠳᠡᠵᠦ ᠪᠠᠶᠢᠭ᠎ᠠ ᠦᠶ᠎ᠡ ᠳ᠋ᠦ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠲᠡᠳᠡᠨ  ᠦ ᠨᠦᠬᠦᠴᠡᠯ ᠪᠠᠶᠢᠳᠠᠯ  ᠵ ᠳᠡᠯᠡᠬᠡᠢ ᠨᠡᠶᠢᠲᠡ ᠶ᠋ᠢᠨ ᠠᠩᠬᠠᠷᠤᠯ   ᠤᠨ  ᠲᠥᠪ  ᠳᠦ ᠣᠷᠤᠭᠤᠯᠳᠠᠭ᠃  ᠮᠠᠨ  ᠦ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠲᠡᠳᠡᠨ  ᠵ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠤᠯᠠᠳᠠ ᠠᠷᠭ᠎ᠠ ᠬᠡᠮᠵᠢᠶ ᠡ ᠠᠪᠴᠤ ᠠᠵᠢᠯᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus1.png",
  },
  {
    id: 2,
    title:
      "ᠪᠢᠳᠡ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ᠂ ᠪᠣᠳᠤᠯᠭ᠎ᠠ ᠳ᠋ᠤ ᠨᠦᠯᠦᠭᠡᠯᠡᠳᠡᠭ",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨᠭᠡᠷᠡᠭᠡ ᠪᠡᠷ ᠬᠦᠯᠢᠶᠡᠭᠰᠡᠨ ᠡᠭᠦᠷᠭᠡ ᠪᠡᠨ ᠪᠡᠶᠡᠯᠡᢉᠦᠯᠵᠦ ᠴᠢᠳᠠᠬᠤ  ᠦᠭᠡᠢ ᠪᠠᠶᠢᠭ᠎ᠠ ᠤᠯᠤᠰ ᠣᠷᠤᠨ ᠨᠤᠭᠤᠳ   ᠵ ᠲᠣᠳᠤᠷᠬᠠᠶᠢᠯᠠᠵᠤ᠂ ᠱᠠᠭᠠᠷᠳᠠᠯᠭᠠᠲᠠᠢ ᠥᢉᠡᠷᠡᠴᠢᠯᠡᠯᠲᠡ ᠶ᠋ᠢ ᠲᠡᠳᠡᠭᠡᠷ ᠤᠯᠤᠰ ᠣᠷᠤᠨ ᠨᠤᠭᠤᠳ ᠬᠡᠷᠡᠭᠵᠢᠭᠦᠯᠡᠬᠦ  ᠵᠢ ᠱᠠᠭᠠᠷᠳᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus2.png",
  },
  {
    id: 3,
    title:
      "ᠪᠢᠳᠡ ᠭᠡᠮᠲᠦ  ᠡᠲᠡᢉᠡᠳ  ᠤᠳ  ᠵ ᠰᠢᠳᠤᠷᠭᠤ ᠶᠣᠰᠤᠨ  ᠦ ᠡᠮᠦᠨ᠎ᠡ ᠠᠪᠴᠢᠷᠠᠳᠠᠭ᠃",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠵᠥᠷᠢᠴᠡᠯ   ᠵ ᠲᠠᠰᠤᠯᠤᠨ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ ᠠᠷᠭ᠎ᠠ ᠬᠡᠮᠵᠢᠶ ᠡ ᠠᠪᠬᠤ ᠶ᠋ᠢ ᠤᠷᠢᠶᠠᠯᠠᠵᠤ᠂ ᠪᠤᠷᠤᠭᠤᠲᠠᠢ ᠡᠲᠡᠭᠡᠳ  ᠤᠳ  ᠵ ᠰᠢᠳᠤᠷᠭᠤ ᠰᠢᠭᠦᠬᠦ ᠶ᠋ᠢᠨ ᠡᠮᠦᠨ᠎ᠡ ᠠᠪᠴᠢᠷᠠᠬᠤ ᠶ᠋ᠢ ᠤᠷᠢᠶᠠᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus3.png",
  },
  {
    id: 4,
    title:
      "ᠪᠢᠳᠡ ᠳᠡᠯᠡᠬᠡᠢ ᠳᠠᠬᠢᠨ  ᠳᠤ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ  ᠵᠢ ᠪᠡᠬᠢᠵᠢᠭᠦᠯᠳᠡᠭ᠂",
    body: "ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠬᠠᠤᠯᠢ ᠲᠣᠭᠲᠠᠭᠠᠮᠵᠢ ᠶ᠋ᠢᠨ ᠴᠣᠭᠤᠷᠬᠠᠢ ᠶ᠋ᠢ ᠢᠯᠡᠷᠡᢉᠦᠯᠵᠦ᠂ ᠰᠢᠨ᠎ᠡ ᠠᠷᠭ᠎ᠠ ᠬᠡᠷᠭᠡᠰᠡᠯ ᠂ ᠮᠧᠬᠠᠨᠢᠰᠮ ᠳ᠋ᠤ ᠱᠠᠭᠠᠷᠳᠠᠯᠭᠠᠲᠠᠢ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ  ᠶ᠋ᠢᠨ ᠵᠢᠷᠤᠮ  ᠵ ᠲᠣᠳᠤᠷᠬᠠᠶᠢᠯᠠᠳᠠᠭ᠃",
    image: "/mng/images/aboutus4.png",
  },
];

const historyItems = [
  {
    id: 1,
    date: "᠑᠙᠖᠑",
    image: "/mng/images/internationalhistoryimage1.png",
    desc: "ᠡᠷᠭᠡ ᠴᠢᠯᠦᢉᠡᠨ  ᠦ ᠲᠦᠯᠦᠭᠡ” ᠬᠤᠨᠳᠠᠭ᠎ᠠ ᠡᠷᢉᠦᢉᠰᠡᠨ  ᠦ  ᠪᠡᠨ ᠲᠦᠯᠦᠭᠡ ᠬᠣᠷᠢᠭᠳᠠᠭᠰᠠᠨ ᠫᠣᠷᠲ᠋ᠦ᠋ᠭᠠᠯᠢ ᠶ᠋ᠢᠨ ᠬᠣᠶᠠᠷ ᠣᠶᠤᠲᠠᠨ  ᠦ ᠲᠤᠬᠠᠢ ᠰᠣᠨᠤᠰᠤᠭᠠᠳ ᠠᠩᢉᠯᠢ ᠶ᠋ᠢᠨ ᠬᠠᠤᠯᠢᠴᠢ᠂ ᠫᠧᠲ᠋ᠧᠷ ᠪᠧᠨᠧᠨ᠋ᠰᠣᠨ᠋᠂ ᠠᠷᠭ᠎ᠠ ᠬᠡᠮᠵᠢᠶ ᠡ ᠠᠪᠬᠤ ᠶᠣᠰᠤᠲᠠᠢ ᠬᠡᠮᠡᠨ ᠦᠵᠡᠨ᠂ ᠡᠷᢉᠢᠯᠲᠡ ᠪᠤᠴᠠᠯᠲᠠ ᠦᢉᠡᠢ ᠪᠡᠷ ᠲᠡᠮᠡᠴᠡᠬᠦ ᠪᠡᠷ ᠰᠡᠢᠳᠦᠭᠰᠡᠨ  ᠶᠤᠮ᠃ ᠑᠙᠖᠑ ᠣᠨ  ᠦ ᠕ ᠳ᠋ᠤᠭᠠᠷ ᠰᠠᠷ᠎ᠠ ᠶ᠋ᠢᠨ ᠒᠘- ᠳᠤ “The Observer” ᠰᠡᠳᠬᠦᠯ ᠳ᠋ᠦ “ᠮᠠᠷᠲᠠᠭᠳᠠᠭᠰᠠᠨ ᠬᠣᠷᠢᠭᠳᠠᠯ  ᠤᠳ” ᠨᠡᠷ᠎ᠡ ᠲᠡᠢ ᠤᠷᠢᠶᠠᠯᠭ᠎ᠠ ᠪᠠᠨ ᠨᠡᠶᠢᠲᠡᠯᠡᢉᠦᠯᠦᢉᠰᠡᠨ ᠨᠢ ᠣᠯᠠᠨ ᠬᠦᠮᠦᠨ  ᠦ ᠳᠡᠮᠵᠢᠯᠭᠡ ᠶ᠋ᠢ ᠠᠪᠤᠪᠠ᠃  ᠡᠨᠡ ᠪᠤᠰᠤᠷᠮᠠᠭ ᠶᠠᠪᠤᠳᠠᠯ ᠳ᠋ᠤ ᠪᠤᠬᠢᠮᠳᠠᠭᠰᠠᠨ ᠬᠦᠮᠦᠨ ᠲᠡᠷᠡ ᠭᠠᠭᠴᠠᠭᠠᠷ ᠵᠢᠡᠨ ᠪᠢᠰᠢ ᠪᠠᠶᠢᠪᠠ᠃ ᠫᠧᠲ᠋ᠧᠷ ᠪᠧᠨᠧᠨ᠋ᠰᠣᠨ᠋  ᠦ ᠤᠷᠢᠶᠠᠯᠭ᠎ᠠ ᠬᠦᠮᠦᠰ ᠲᠦ ᠲᠡᠮᠡᠴᠡᠬᠦ ᠠᠷᠭ᠎ᠠ ᠬᠡᠷᠡᠭᠰᠡᠯ ᠪᠣᠯᠤᠭᠰᠠᠨ ᠶᠤᠮ᠎᠃  ᠨᠢᠭᠡ ᠨᠢᠭᠡ ᠪᠡᠷ ᠵᠢᠡᠨ ᠬᠦᠮᠦᠰ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠳ᠋ᠦ ᠨᠢᢉᠡᠳᠴᠦ᠂ ᢉᠡᠰᠢᢉᠦᠨ ᠪᠣᠯᠤᠭᠰᠠᠭᠠᠷ ᠪᠠᠶᠢᠪᠠ᠃  ᠢᠩᢉᠢᠵᠦ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠠᠩᠬ ᠠ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠳᠠᠭᠰᠠᠨ ᠶᠤᠮ᠃",
  },
  {
    id: 2,
    date: "᠑᠙᠗᠗",
    image: "/mng/images/internationalhistoryimage2.png",
    desc: "᠑᠙᠗᠗ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠨᠢ “ᠡᠷᠬᠡ ᠴᠢᠯᠦᠭᠡ᠂ ᠰᠢᠳᠤᠷᠭᠤ ᠶᠣᠰᠤᠨ ᠦ ᠦᠨᠳᠦᠰᠦ ᠰᠠᠭᠤᠷᠢ ᠶ᠋ᠢ ᠪᠠᠲᠤᠯᠠᠭᠠᠵᠢᠭᠤᠯᠵᠤ”᠂ ᠤᠯᠠᠮ  ᠵᠢᠡᠷ ᠳᠡᠯᠡᠬᠡᠢ ᠶ᠋ᠢᠨ ᠡᠩᠬᠡ ᠲᠠᠶᠢᠪᠤᠩ   ᠵ ᠲᠣᠭᠲᠠᠭᠠᠬᠤ ᠳ᠋ᠤ ᠬᠤᠪᠢ ᠨᠡᠮᠡᠷᠢ ᠪᠡᠨ ᠣᠷᠤᠭᠤᠯᠤᠭᠰᠠᠨ  ᠦ ᠲᠦᠯᠦᠭᠡ ᠨᠣᠪᠧᠯ  ᠤᠨ ᠡᠩᠬᠡ ᠲᠠᠶᠢᠪᠤᠩ  ᠤᠨ ᠱᠠᠩᠨᠠᠯ ᠬᠦᠷᠲᠡᠪᠡ᠃  ᠡᠨᠡ ᠨᠢ ᠳᠡᠯᠡᠬᠡᠢ ᠳᠠᠶᠠᠭᠠᠷᠬᠢ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ  ᠤᠨ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ  ᠤᠨ ᠰᠢᠷᠭᠠᠭᠤ ᠬᠦᠳᠡᠯᠮᠦᠷᠢ᠂ ᠲᠤᠭᠤᠰᠢᠲᠠᠢ ᠪᠠᠶᠢᠳᠠᠯ  ᠤᠨ ᠦᠷ᠎ᠡ ᠳ᠋ᠦᠩ ᠶᠤᠮ᠎᠃",
  },
  {
    id: 3,
    date: "᠑᠙᠘᠘",
    image: "/mng/images/internationalhistoryimage3.png",
    desc: "᠑᠙᠘᠘ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ “ᠶᠠᠭ ᠤᠳᠤ ᠠ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ” ᠷᠣᠻ ᠻᠣᠨᠼᠧᠷᠲ  ᠵᠢ ᠵᠤᠬᠢᠶᠠᠨ ᠪᠠᠢᠭᠤᠯᠠᠪᠠ᠃  ᠨᠢᠭᠡᠳᠦᠭᠰᠡᠨ  ᠦᠨᠳᠦᠰᠦᠲᠡᠨ  ᠦ ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭ᠎ᠠ ᠶ᠋ᠢᠨ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠲᠦᢉᠡᠮᠡᠯ ᠲᠤᠩᠬᠠᠭᠯᠠᠯ  ᠤᠨ (UDHR) ᠔᠐ ᠵᠢᠯ  ᠤᠨ ᠣᠢ ᠶ᠋ᠢ ᠲᠤᠬᠢᠶᠠᠯᠳᠠᠭᠤᠯᠤᠨ ᠲᠤᠬᠠᠢ ᠶ᠋ᠢᠨ ᠦᠶ᠎ᠡ ᠶ᠋ᠢᠨ ᠬᠠᠮᠤᠭ  ᠤᠨ ᠠᠯᠳᠠᠷᠲᠠᠢ ᠬᠠᠮᠲᠤᠯᠢᠭ  ᠤᠳ  ᠤᠨ ᠣᠷᠤᠯᠴᠠᠭᠰᠠᠨ ᠠᠶᠠᠯᠠᠨ ᠲᠣᠭᠯᠠᠯᠲᠠ ᠬᠢᠪᠡ᠃",
  },
  {
    id: 4,
    date: "᠑᠙᠙᠔",
    image: "/mng/images/internationalhistoryimage4.png",
    desc: "᠑᠙᠙᠔ ᠮᠣᠩᠭᠣᠯ  ᠤᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠨᠢ ᠑᠙᠙᠔ ᠤᠨ  ᠠᠴᠠ ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠪᠠᠨ ᠶᠠᠪᠤᠭᠤᠯᠵᠤ ᠡᠬᠢᠯᠡᠪᠡ᠃  ᠪᠢᠳᠡ ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ  ᠤᠳ  ᠵᠢᠡᠷ ᠳᠠᠮᠵᠢᠭᠤᠯᠤᠨ ᠢᠷᠭᠡᠳ  ᠲᠦ ᠢᠷᠭᠡᠨ  ᠦ᠂ ᠤᠯᠤᠰ ᠲᠥᠷᠦ ᠶ᠋ᠢᠨ᠂ ᠡᠳ᠋  ᠤᠨ ᠵᠠᠰᠠᠭ  ᠤᠨ ᠪᠣᠯᠤᠨ ᠨᠡᠶᠢᢉᠡᠮ ᠰᠣᠶᠤᠯ  ᠤᠨ ᠡᠷᠬᠡ ᠶ᠋ᠢ ᠨᠢ ᠲᠠᠨᠢᠭᠤᠯᠬᠤ ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠶ᠋ᠢ ᠰᠤᠷᠭᠠᠯᠲᠠ᠂ ᠣᠯᠠᠨ ᠨᠡᠶᠢᠲᠡ ᠶ᠋ᠢᠨ ᠦᠶᠯᠡ ᠠᠵᠢᠯᠯᠠᠭᠠᠨ  ᠦ ᠬᠡᠯᠪᠡᠷᠢ  ᠨᠦᠭᠦᠳ  ᠵᠢᠡᠷ ᠵᠤᠬᠢᠶᠡᠨ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠰᠠᠭᠠᠷ ᠢᠷᠡᢉᠰᠡᠨ᠃",
  },
  {
    id: 5,
    date: "᠒᠐᠑᠑-᠒᠐᠑᠒",
    image: "/mng/images/internationalhistoryimage5.png",
    desc: '᠒᠐᠑᠑-᠒᠐᠑᠒ ᠣᠯᠠᠨ ᠤᠯᠤᠰ  ᠤᠨ ᠨᠠᠷᠢᠨ ᠪᠢᠴᠢᠭ  ᠤᠨ ᠳᠠᠷᠤᠭ᠎ᠠ ᠨᠠᠷ  ᠤᠨ ᠭᠠᠵᠠᠷ  ᠠᠴᠠ ᠬᠦᠳᠡᠯᠭᠡᠨ  ᠦ ᠬᠦᠭᠵᠢᠯ  ᠬᠠᠷᠢᠭᠤᠴᠠᠭᠰᠠᠨ ᠲᠡᠷᠢᢉᠦᠨ ᠵᠠᠬᠢᠷᠤᠯ ᠻᠣᠯᠮ ᠣ‍᠂ᠻᠦᠨᠠᠻᠠᠢ ᠶ᠋ᠢᠨ ᠠᠶᠢᠯᠴᠢᠯᠠᠯ ᠬᠢᠵᠦ᠂ᠮᠣᠩᠭᠤᠯ ᠤᠯᠤᠰ ᠲᠤ ᠵᠤᠬᠢᠶᠠᠭᠳᠠᠵᠤ  ᠪᠤᠢ «ᠠᠭᠤᠯᠠ ᠠᠭᠤᠷᠬᠠᠢ ᠪᠠ ᠬᠦᠮᠦᠨ  ᠦ ᠡᠷᠬᠡ ᠴᠢᠭᠤᠯᠭᠠᠨ»- ᠳ᠋ᠤ ᠣᠷᠤᠯᠴᠠᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠢᠨ᠋ᠯ  ᠤᠨ ᠲᠤᠷᠰᠢᠯᠭ᠎ᠠ᠂ᠪᠠᠶᠢᠷᠢ ᠰᠠᠭᠤᠷᠢ ᠶ᠋ᠢ ᠲᠠᠨᠢᠯᠴᠠᠭᠤᠯᠵᠤ᠂ ᠤᠯᠤᠰ  ᠤᠨ ᠶᠡᠬᠡ ᠬᠤᠷᠤᠯ  ᠤᠨ ᠳᠡᠳᠡ ᠳᠠᠷᠤᠭ᠎ᠠ ᠲᠠᠢ ᠠᠭᠤᠯᠵᠠᠯᠲᠠ ᠬᠢᠨ "᠒᠐᠑᠒-᠒᠐᠑᠕ ᠣᠨ ᠳ᠋ᠤ ᠠᠵᠢᠯᠯᠠᠬᠤ ᠤ ᠶᠡ ᠬᠤ- ᠳᠤ ᠰᠠᠨᠠᠯ ᠪᠣᠯᠭᠠᠬᠤ ᠬᠦᠮᠦᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠬᠡᠯᠡᠯᠴᠡᠬᠦ ᠠᠰᠠᠭᠤᠳᠠᠯ   ᠵ ᠦᠷᠭᠡᠨ  ᠪᠠᠷᠢᠪᠠ᠃',
  },
  {
    id: 6,
    date: "ᠥᠨᠦᠳᠦᠷ",
    image: "/mng/images/internationalhistoryimage6.png",
    desc: "ᠥᠨᠦᠳᠦᠷ᠂ ᠮᠣᠩᠭᠣᠯ ᠤᠯᠤᠰ  ᠤᠨ ᠬᠡᠮᠵᠢᠶᠡᠨ ᠳ᠋ᠦ ᠙᠐᠐᠐ ᠭᠠᠷᠤᠢ ᢉᠡᠰᠢᢉᠦᠨ᠂ ᠳᠡᠮᠵᠢᢉᠴᠢᠳ ᠲᠡᠢ᠂ ᠨᠡᠶᠢᠰᠯᠡᠯ ᠪᠣᠯᠤᠨ ᠣᠷᠤᠨ ᠨᠤᠲᠤᠭ ᠤᠨ᠂ ᠮᠡᠷᢉᠡᠵᠢᠯ᠂ ᠰᠣᠨᠢᠷᠬᠠᠯ  ᠤᠨ ᠒᠕ ᠪᠦᠯᠦᠭ ᠲᠡᠢ᠃  ᠮᠣᠩᠭᠣᠯ ᠤᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠨᠢ ᠬᠦᠮᠦᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠪᠣᠯᠪᠠᠰᠤᠷᠠᠯ᠂ ᠦᠵᠡᠯ ᠪᠣᠳᠤᠯ ᠵᠢᠡᠨ ᠢᠯᠡᠷᠬᠡᠢᠢᠯᠡᠬᠦ ᠡᠷᠬᠡ ᠴᠢᠯᠦᠭᠡ᠂ ᠡᠳ᠋  ᠤᠨ ᠵᠠᠰᠠᠭ᠂ ᠨᠡᠶᠢᢉᠡᠮ᠂ ᠰᠣᠶᠤᠯ  ᠤᠨ ᠡᠷᠬᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠶ᠋ᠢᠨ ᠲᠦᠯᠦᠭᠡ᠂ ᠬᠦᠮᠦᠨ ᠦ ᠡᠷᠬᠡ ᠬᠠᠮᠠᠭᠠᠯᠠᠭᠴᠢ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ᠂ ᠡᠷᠡᢉᠦᠳᠡᠨ ᠰᠢᠭᠦᠬᠦ ᠶ᠋ᠢ ᠵᠣᠭᠰᠤᠭᠠᠬᠤ᠂ ᠡᠷᠦᠰᠳᠡᠯ ᠳ᠋ᠦ ᠪᠤᠢ ᠬᠦᠮᠦᠰ   ᠵ ᠬᠠᠮᠠᠭᠠᠯᠠᠬᠤ ᠦᠢᠯᠡ ᠠᠵᠢᠯᠯᠠᠭᠠᠨ  ᠡᠴᠡ ᠡᠬᠢᠯᠡᠭᠦᠯᠡᠭᠡᠳ᠂ ᠢᠯᠭᠠᠪᠤᠷᠢᠯᠠᠨ ᠭᠠᠳᠠᠭᠤᠷᠬᠠᠯᠲᠠ ᠲᠠᠢ ᠲᠡᠮᠡᠴᠡᠬᠦ᠂ ᠳᠦᠷᠪᠡᢉᠰᠡᠳ ᠪᠣᠯᠤᠨ ᠴᠠᠭᠠᠴᠢᠳ ᠤᠨ ᠡᠷᠬᠡ ᠶ᠋ᠢ ᠬᠠᠮᠠᠭᠠᠯᠠᠵᠤ᠂ ᠡᠷᠬᠡ ᠶ᠋ᠢ ᠨᠢ ᠪᠠᠲᠤᠯᠠᠭᠠᠵᠢᠭᠤᠯᠬᠤ ᠶ᠋ᠢᠨ ᠲᠦᠯᠦᠭᠡ ᠠᠵᠢᠯᠯᠠᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ᠃ ᠡᠷᠬᠡ ᠴᠢᠯᠦᠭᠡ᠂ ᠨᠡᠷ᠎ᠡ ᠲᠥᠷᠦ ᠳ᠋ᠦ ᠨᠢ ᠵᠠᠨᠤᠯᠬᠢᠯᠡᠭᠰᠡᠨ ᠬᠡᠨ ᠪᠦᠬᠦᠨ  ᠦ ᠲᠦᠯᠦᠭᠡ ᠪᠢᠳᠡ ᠳᠠᠭᠤᠷᠠᠳᠠᠭ᠃",
  },
];

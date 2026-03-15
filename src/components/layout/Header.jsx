import Button from "@/components/common/Button";
import SearchModal from "@/components/common/SearchModal";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";


export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const router = useRouter();
  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  // Menu items for the 2x3 grid - exact old web order
  const menuItems = [
    {
      text: "ᠪᠢᠳᠡᠨ ᠦ ᠲᠤᠬᠠᠢ",
      link: "/about",
      hasDropdown: true,
      dropdownItems: [
        { text: "ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭᠠ ᠶ᠋ᠢᠨ ᠪᠦᠲᠦᠴᠡ", link: "/about/1" },
        { text: "ᠲᠠᠶᠢᠯᠤᠨ", link: "/about/3" },
        { text: "ᠲᠦᢉᠡᠮᠡᠯ ᠠᠰᠠᠭᠤᠯᠲᠠ ᠬᠠᠷᠢᠭᠤᠯᠲᠠ", link: "/faq" },
        { text: "ᠮᠣᠩᠭᠣᠯ ᠤᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠤᠨ ᠲᠡᠦᠬᠡᠨ ᠲᠣᠪᠴᠢᠶᠠ", link: "/about/2" },
        { text: "ᠶᠡᠷᠦᠩᠬᠡᠢ ᠴᠢᠭᠤᠯᠭᠠᠨ", link: "/about/5" },
        { text: "ᠬᠣᠯᠪᠤᠭᠠ ᠪᠠᠷᠢᠬᠤ", link: "/contact" },
      ],
    },
    {
      text: "ᠮᠡᠳᠡᠬᠡ᠂ ᠮᠡᠳᠡᢉᠡᠯᠡᠯ",
      link: "/news",
      hasDropdown: true,
      dropdownItems: [
        { text: "ᠮᠡᠳᠡᠬᠡ", link: "/news" },
        { text: "ᠮᠡᠳᠡᢉᠳᠡᠯ ᠪᠠᠶᠢᠷᠢ ᠰᠠᠭᠤᠷᠢ", link: "/news?type=statements" },
        { text: "ᠰᠠᠶᠢᠨ ᠮᠡᠳᠡᠬᠡ", link: "/news?type=good_news" },
      ],
    },
    { text: "ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ", link: "/campaign" },
    {
      text: "ᠡᠷᠬᠡ ᠪᠡᠨ ᠮᠡᠳᠡᠶᠡ",
      link: "/knowrights",
      hasDropdown: true,
      dropdownItems: [
        { text: "ᠰᠤᠷᠭᠠᠯᠲᠠ", link: "/lessons" },
        { text: "ᠴᠠᠬᠢᠮ ᠨᠣᠮ ᠤᠨ ᠰᠠᠩ", link: "/library" },
        { text: "ᠫᠣᠳ᠋ᠻᠠᠰᠲ", link: "/podcasts" },
        { text: "ᠴᠠᠬᠢᠮ ᠰᠤᠷᠭᠠᠯᠲᠠ", link: "/online-lessons" },
        { text: "ᠸᠢᠳᠧᠤ᠋", link: "/videos" },
      ],
    },
    {
      text: "ᠲᠠᠨ ᠦ ᠣᠷᠤᠯᠴᠠᠭᠠ",
      link: "/participation",
      hasDropdown: true,
      dropdownItems: [
        {
          text: "ᠣᠯᠠᠨ ᠨᠡᠶᠢᠲᠡ ᠶ᠋ᠢᠨ ᠠᠷᠭᠠ ᠬᠡᠮᠵᠢᠶᠡ",
          link: "/participation/events",
        },
        {
          text: "ᠰᠠᠶᠢᠨ ᠳᠤᠷᠠ ᠶ᠋ᠢᠨ ᠪᠣᠯᠤᠨ ᠳᠠᠳᠤᠯᠭᠠ ᠶ᠋ᠢᠨ ᠠᠵᠢᠯ",
          link: "/participation/volunteer",
        },
        {
          text: "ᠡᠷᠬᠡ ᠢᠶᠨ ᠢᠶᠡᠨ ᠲᠥᠯᠦᠬᠡ ᠪᠢᠴᠢᠴᠡᢉᠡᠶᠡ",
          link: "/campaign/writeforrights",
        },
        {
          text: "ᠬᠦᠮᠦᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᠬᠡ ᠵᠠᠯᠠᠭᠤᠴᠤᠳ",
          link: "/participation/youthhumanrights",
        },
        {
          text: "ᠬᠦᠮᠤᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠨᠢᠳᠦ",
          link: "/participation/humanrighteye",
        },
      ],
    },
    { text: "ᢉᠡᠰᠢᢉᠦᠨᠴᠢᠯᠡᠯ", link: "/member" },
  ];

  return (
    <div className="h-full py-4 px-2 max-h-screen min-w-[150px] inline-flex flex-col items-center justify-between gap-4 bg-white border-r border-[#E3E3E3] z-20">
      <Link href="/" className="">
        <Image
          src={"/mng/images/amnesty-wide-logo.png"}
          alt="logo"
          width={150}
          height={60}
          className="object-contain w-[150px] h-[60px]"
        />
      </Link>
      <div className="">
        {/* 2x3 Grid Layout - spans top to bottom, then continues in col 2 */}
        <div className="grid grid-cols-2 gap-2">
          {menuItems.map((item, index) => (
            <div key={index} className="relative flex justify-center items-center w-full h-full">
              {item.hasDropdown ? (
                <div
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  className="flex justify-center items-center w-full h-full"
                >
                  <Link href={item.link || "#"} className="flex justify-center items-center w-full h-full">
                    <div className="py-3 px-1 min-w-[36px] flex items-center justify-center cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
                      <p
                        className="text-black font-bold text-xs"
                        style={{
                          writingMode: "vertical-lr",
                        }}
                      >
                        {item.text}
                      </p>
                    </div>
                  </Link>
                  {activeDropdown === index && (
                    <div className="absolute left-[90%] top-[-30px] z-30 pl-[10%]">
                      <div className="bg-white rounded-xl p-6 border border-[#E3E3E3] shadow-lg">
                        <div className="flex justify-between items-center">
                          <div className="grid grid-cols-3 grid-rows-2 gap-10">
                            {item.dropdownItems.map(
                              (dropdownItem, dropdownIndex) => (
                                <Link
                                  key={dropdownIndex}
                                  href={dropdownItem.link}
                                  className="flex justify-center items-center h-full"
                                >
                                  <div
                                    className={`flex justify-center items-center cursor-pointer group rounded-md hover:bg-gray-50 transition-all duration-200 py-1 px-2 ${dropdownIndex <
                                      item.dropdownItems.length - 1
                                      ? "border-b border-gray-200"
                                      : ""
                                      }`}
                                  >
                                    <p
                                      className="text-black font-bold group-hover:text-[#444] transition-colors text-xs"
                                      style={{
                                        writingMode: "vertical-lr",
                                      }}
                                    >
                                      {dropdownItem.text}
                                    </p>
                                  </div>
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : item.link ? (
                <Link href={item.link} className="flex justify-center items-center w-full h-full">
                  <div className="py-3 px-1 min-w-[36px] flex items-center justify-center cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
                    <p
                      className="text-black font-bold text-xs"
                      style={{
                        writingMode: "vertical-lr",
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="py-3 px-1 min-w-[36px] flex items-center justify-center cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
                  <p
                    className="text-black font-bold text-xs"
                    style={{
                      writingMode: "vertical-lr",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <button className="text-base text-black px-3 py-2 rounded border border-[#E3E3E3] hover:bg-gray-50 transition-colors">
        MNG
      </button>
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#432C2C] to-transparent via-50%" />
      <button
        className="hover:bg-gray-100 rounded-md transition-colors"
        onClick={() => setIsSearchOpen(true)}
      >
        <Icon icon={"lucide:search"} fontSize={25} />
      </button>
      <Button
        text={<span>ᠡᠮᠨᠧᠰᠲ᠋ᠢ <br /> ᠳᠡᠯᢉᠡᢉᠦᠷ</span>}
        onClick={() => {
          router.push("/shop");
        }}
        type="primary"
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}

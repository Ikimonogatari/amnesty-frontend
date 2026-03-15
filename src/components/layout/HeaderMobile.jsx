import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import SearchModal from "../common/SearchModal";


export default function HeaderMobile() {
  const [showMenu, setShowMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [menuTransitioning, setMenuTransitioning] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => {
    setMenuTransitioning(true);
    setShowMenu(!showMenu);
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // Same menu items as desktop - exact old web order
  const menuItems = [
    {
      text: "ᠪᠢᠳᠡᠨ ᠦ ᠲᠤᠬᠠᠢ",
      link: "/about",
      hasDropdown: true,
      dropdownItems: [
        { text: "ᠪᠠᠶᠢᠭᠤᠯᠤᠯᠭᠠ ᠶ᠋ᠢᠨ ᠪᠦᠲᠦᠴᠡ", link: "/about/1" },
        { text: "ᠮᠣᠩᠭᠣᠯ ᠤᠨ ᠡᠮᠨᠧᠰᠲ᠋ᠢ ᠢᠨ᠋ᠲ᠋ᠧᠷᠨᠧᠱᠨ᠋ᠨᠯ ᠤᠨ ᠲᠡᠦᠬᠡᠨ ᠲᠣᠪᠴᠢᠶᠠ", link: "/about/2" },
        { text: "ᠲᠠᠶᠢᠯᠤᠨ", link: "/about/3" },
        { text: "ᠶᠡᠷᠦᠩᠬᠡᠢ ᠴᠢᠭᠤᠯᠭᠠᠨ", link: "/about/5" },
        { text: "ᠲᠦᢉᠡᠮᠡᠯ ᠠᠰᠠᠭᠤᠯᠲᠠ ᠬᠠᠷᠢᠭᠤᠯᠲᠠ", link: "/faq" },
        { text: "ᠬᠣᠯᠪᠤᠭᠠ ᠪᠠᠷᠢᠬᠤ", link: "/contact" },
      ],
    },
    { text: "ᠻᠠᠮᠫᠠᠨᠢᠲᠤ ᠠᠵᠢᠯ", link: "/campaign" },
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
          text: "ᠬᠦᠮᠦᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠲᠥᠯᠦᠬᠡ ᠵᠠᠯᠠᠭᠤᠴᠤᠳ",
          link: "/participation/youthhumanrights",
        },
        {
          text: "ᠰᠠᠶᠢᠨ ᠳᠤᠷᠠ ᠶ᠋ᠢᠨ ᠪᠣᠯᠤᠨ ᠳᠠᠳᠤᠯᠭᠠ ᠶ᠋ᠢᠨ ᠠᠵᠢᠯ",
          link: "/participation/volunteer",
        },
        {
          text: "ᠬᠦᠮᠤᠨ ᠦ ᠡᠷᠬᠡ ᠶ᠋ᠢᠨ ᠨᠢᠳᠦ",
          link: "/participation/humanrighteye",
        },
        {
          text: "ᠡᠷᠬᠡ ᠢᠶᠨ ᠢᠶᠡᠨ ᠲᠥᠯᠦᠬᠡ ᠪᠢᠴᠢᠴᠡᢉᠡᠶᠡ",
          link: "/campaign/writeforrights",
        },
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
    {
      text: "ᠡᠷᠬᠡ ᠪᠡᠨ ᠮᠡᠳᠡᠶᠡ",
      link: "/knowrights",
      hasDropdown: true,
      dropdownItems: [
        { text: "ᠰᠤᠷᠭᠠᠯᠲᠠ", link: "/lessons" },
        { text: "ᠴᠠᠬᠢᠮ ᠰᠤᠷᠭᠠᠯᠲᠠ", link: "/online-lessons" },
        { text: "ᠴᠠᠬᠢᠮ ᠨᠣᠮ ᠤᠨ ᠰᠠᠩ", link: "/library" },
        { text: "ᠸᠢᠳᠧᠤ᠋", link: "/videos" },
        { text: "ᠫᠣᠳ᠋ᠻᠠᠰᠲ", link: "/podcasts" },
      ],
    },
    { text: "ᢉᠡᠰᠢᢉᠦᠨᠴᠢᠯᠡᠯ", link: "/member" },
  ];

  useEffect(() => {
    // Add overflow hidden to body when menu is open
    if (showMenu) {
      document.body.style.overflow = "hidden";
    } else {
      setActiveDropdown(null);
      document.body.style.overflow = "";
    }

    // Clear transition state after animation completes
    const timer = setTimeout(() => {
      setMenuTransitioning(false);
    }, 300);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [showMenu]);

  return (
    <div className="relative h-[60px] w-full bg-white flex items-start p-2 justify-between z-10">
      <div
        className={`flex items-center gap-[10px] ${
          showMenu ? "opacity-50" : ""
        } transition-opacity duration-300`}
      >
        <Image
          src={"/mng/images/amnesty-wide-logo.png"}
          alt="logo"
          width={100}
          height={40}
          className=""
        />
        <Icon
          onClick={toggleMenu}
          icon="tabler:menu-deep"
          fontSize={35}
          style={{ transform: "scaleX(-1)" }}
          className="text-[#33363F] cursor-pointer"
        />
      </div>
      <div className={`h-full flex items-center gap-[10px] mr-[10px]`}>
        <button
          className="w-10 h-10 rounded-md transition-colors hover:bg-gray-100"
          onClick={() => setIsSearchOpen(true)}
        >
          <Icon icon={"lucide:search"} fontSize={25} />
        </button>
        <button
          className="w-10 h-10 bg-[#FFFF00] rounded-md flex items-center justify-center"
          onClick={() => {
            router.push("/shop");
          }}
        >
          <Image src={"/mng/icons/bag.svg"} alt="bag" width={25} height={25} />
        </button>
      </div>

      <div
        className={`absolute top-0 left-0 w-[100px] h-screen bg-white z-20 flex flex-col items-center transform transition-transform duration-300 border-r border-[#E3E3E3] ${
          showMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="w-full flex justify-between items-center p-2">
          <Image
            src={"/mng/images/amnesty-wide-logo.png"}
            alt="logo"
            width={100}
            height={40}
            className=""
          />
        </div>

        <div className="mt-4 px-4">
          {/* 2x3 Grid Layout for Mobile - spans top to bottom, then continues in col 2 */}
          <div className="grid grid-cols-2 gap-3">
            {menuItems.map((item, index) => (
              <div key={index} className="relative">
                {item.hasDropdown ? (
                  <div>
                    <div className="flex flex-col items-center">
                      <Link href={item.link || "#"}>
                        <div className="p-2 cursor-pointer hover:bg-gray-100 rounded-md transition-colors text-center">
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
                      <button
                        className="mt-1 p-1 cursor-pointer hover:bg-gray-100 rounded transition-colors"
                        onClick={() => toggleDropdown(index)}
                      >
                        <Icon
                          icon={
                            activeDropdown === index
                              ? "mdi:chevron-up"
                              : "mdi:chevron-down"
                          }
                          className="text-gray-600 text-sm"
                        />
                      </button>
                    </div>
                    {activeDropdown === index && (
                      <div className="absolute left-[105px] top-[-30px] bg-white rounded-xl p-4 z-30 border border-[#E3E3E3] shadow-lg">
                        <div className="flex justify-center items-center">
                          <div className="grid grid-cols-3 grid-rows-2 gap-6">
                            {item.dropdownItems.map(
                              (dropdownItem, dropdownIndex) => (
                                <Link
                                  className="col-span-1"
                                  key={dropdownIndex}
                                  href={dropdownItem.link}
                                >
                                  <div
                                    className={`flex flex-col items-center cursor-pointer group rounded-md hover:bg-gray-50 transition-all duration-200 ${
                                      dropdownIndex <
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
                    )}
                  </div>
                ) : item.link ? (
                  <Link href={item.link}>
                    <div className="p-2 cursor-pointer hover:bg-gray-100 rounded-md transition-colors text-center">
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
                  <div className="p-2 cursor-pointer hover:bg-gray-100 rounded-md transition-colors text-center">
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
      </div>

      {(showMenu || menuTransitioning) && (
        <div
          className={`fixed inset-0 bg-black z-10 transition-opacity duration-300 ${
            showMenu ? "opacity-50" : "opacity-0"
          }`}
          onClick={toggleMenu}
        />
      )}

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}

/** biome-ignore-all lint/a11y/noStaticElementInteractions: who cares */
"use client";

import {
  ChevronDown,
  Home,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DropdownOption {
  name: string;
  value: string;
  param: string;
}

interface DropdownSection {
  title: string;
  param: string;
  options: DropdownOption[];
}

interface NavItem {
  name: string;
  url: string;
  icon: React.ReactNode;
  dropdown?: DropdownSection[];
}

interface ActionItem {
  name: string;
  url: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { name: "Home", url: "/", icon: <Home className="size-5 shrink-0" /> },
  {
    name: "Products",
    url: "/products",
    icon: <ShoppingBag className="size-5 shrink-0" />,
    dropdown: [
      {
        title: "Categories",
        param: "category",
        options: [
          { name: "T-shirts", value: "t-shirts", param: "category" },
          { name: "Shirts", value: "shirts", param: "category" },
          { name: "Trousers", value: "trousers", param: "category" },
          { name: "Shoes", value: "shoes", param: "category" },
          { name: "Socks", value: "socks", param: "category" },
          { name: "Blouse", value: "blouse", param: "category" },
          { name: "Jumpers", value: "jumpers", param: "category" },
        ],
      },
      {
        title: "Gender",
        param: "gender",
        options: [
          { name: "Men", value: "male", param: "sex" },
          { name: "Women", value: "female", param: "sex" },
          { name: "Unisex", value: "unisex", param: "sex" },
        ],
      },
    ],
  },
];

const actionItems: ActionItem[] = [
  {
    name: "Cart",
    url: "/cart",
    icon: <ShoppingCart className="size-5 shrink-0" />,
  },
  { name: "User", url: "/profile", icon: <User className="size-5 shrink-0" /> },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("/");
  const [hoveredAction, setHoveredAction] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    setActiveTab(pathname);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  if (!mounted) return null;

  const handleDropdownSelect = (itemUrl: string, option: DropdownOption) => {
    const params = new URLSearchParams(searchParams.toString());

    if (option.param && option.value) {
      params.set(option.param, option.value);
    }

    setOpenDropdown(null);
    const newUrl = `${itemUrl}?${params.toString()}`;
    router.push(newUrl);
  };

  const handleNavClick = (item: NavItem) => {
    if (item.dropdown) {
      setOpenDropdown(openDropdown === item.name ? null : item.name);
    } else {
      setActiveTab(item.url);
      router.push(item.url);
      setOpenDropdown(null);
    }
  };

  const handleActionClick = (action: ActionItem) => {
    router.push(action.url);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("search", searchQuery.trim());
      router.push(`/products?${params.toString()}`, { scroll: false });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleSearchToggle = () => {
    if (searchOpen) {
      setSearchQuery("");
    }
    setSearchOpen(!searchOpen);
  };

  const isItemActive = (item: NavItem) => {
    if (item.url === "/" && pathname === "/") return true;
    if (item.url !== "/" && pathname.startsWith(item.url)) return true;
    return false;
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999]">
      <div className="flex justify-center pt-3 px-4">
        <motion.div
          className="flex items-center gap-2 bg-black/60 border border-white/15 backdrop-blur-xl py-2.5 px-3 rounded-full shadow-2xl relative"
          initial={{ y: -30, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            width: searchOpen ? "auto" : "auto",
          }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 25,
          }}
        >
          {/* Navigation Items */}
          {navItems.map((item) => {
            const isActive = isItemActive(item);
            const isHovered = hoveredTab === item.name;
            const isOpen = openDropdown === item.name;

            return (
              <div
                key={item.name}
                className="relative"
                onMouseLeave={() => {
                  setHoveredTab(null);
                  if (item.dropdown) {
                    setTimeout(() => setOpenDropdown(null), 150);
                  }
                }}
              >
                <motion.button
                  onClick={() => handleNavClick(item)}
                  onMouseEnter={() => {
                    setHoveredTab(item.name);
                    if (item.dropdown) setOpenDropdown(item.name);
                  }}
                  className={cn(
                    "relative cursor-pointer text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2",
                    "text-white/60 hover:text-white",
                    isActive && "text-white",
                  )}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-full -z-10"
                      layoutId="activeTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    >
                      <div className="absolute inset-0 bg-blue-500/30  rounded-full" />
                      <div className="absolute inset-0 bg-white/10 rounded-full backdrop-blur-sm" />
                      <motion.div
                        className="absolute inset-[-2px] bg-blue-400/20 rounded-full blur-lg"
                        animate={{
                          opacity: [0.5, 0.8, 0.5],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.div>
                  )}

                  <motion.span
                    className="hidden md:inline relative z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.name}
                  </motion.span>
                  <motion.span
                    className="md:hidden relative z-10"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {item.icon}
                  </motion.span>

                  {item.dropdown && (
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="size-4 shrink-0 hidden md:inline" />
                    </motion.div>
                  )}

                  <AnimatePresence>
                    {isHovered && !isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 bg-white/5 rounded-full -z-10 border border-white/10"
                      />
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -15, scale: 0.95 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl py-3 min-w-[240px] overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                      {item.dropdown.map((section, sectionIdx) => (
                        <div
                          key={section.title}
                          className={
                            sectionIdx > 0
                              ? "mt-3 pt-3 border-t border-white/10"
                              : ""
                          }
                        >
                          <div className="px-5 pb-2">
                            <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                              {section.title}
                            </span>
                          </div>
                          {section.options.map((option, idx) => (
                            <motion.button
                              key={option.value}
                              onClick={() =>
                                handleDropdownSelect(item.url, option)
                              }
                              className="w-full text-left px-5 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 relative group"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: sectionIdx * 0.1 + idx * 0.05,
                              }}
                              whileHover={{ x: 6 }}
                            >
                              <span className="relative z-10">
                                {option.name}
                              </span>
                              <motion.div
                                className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 1 }}
                              />
                            </motion.button>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="w-px h-7 bg-gradient-to-b from-transparent via-white/30 to-transparent mx-1.5" />

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.form
                onSubmit={handleSearchSubmit}
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "280px", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="flex items-center gap-2 "
              >
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent"
                />
              </motion.form>
            )}
          </AnimatePresence>

          {/* Search Toggle Button */}
          <motion.button
            onClick={handleSearchToggle}
            className="relative cursor-pointer p-3 rounded-full transition-all duration-300 text-white/60 hover:text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {searchOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="size-5 shrink-0" />
                </motion.div>
              ) : (
                <motion.div
                  key="search"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Search className="size-5 shrink-0" />
                </motion.div>
              )}
            </AnimatePresence>

            {hoveredAction === "Search" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-white/5 rounded-full -z-10 border border-white/10"
              />
            )}
          </motion.button>

          <div className="w-px h-7 bg-gradient-to-b from-transparent via-white/30 to-transparent mx-1.5" />

          {/* Action Items */}
          {actionItems.map((action) => {
            const isHovered = hoveredAction === action.name;

            return (
              <motion.button
                key={action.name}
                onClick={() => handleActionClick(action)}
                onMouseEnter={() => setHoveredAction(action.name)}
                onMouseLeave={() => setHoveredAction(null)}
                className="relative cursor-pointer p-3 rounded-full transition-all duration-300 text-white/60 hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="relative z-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {action.icon}
                </motion.span>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 bg-white/5 rounded-full -z-10 border border-white/10"
                    />
                  )}
                </AnimatePresence>

                {action.name === "Cart" && (
                  <motion.div
                    className="absolute -top-0.5 -right-0.5 bg-gradient-to-br from-red-500 to-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.3,
                      type: "spring",
                      stiffness: 500,
                      damping: 15,
                    }}
                    whileHover={{ scale: 1.15 }}
                  >
                    2
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

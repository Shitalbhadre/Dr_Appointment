import { useRef, useEffect, useState } from "react";

const NavDropdown = ({ sections }) => {
  const dropdownRef = useRef(null);
  const [adjustedLeft, setAdjustedLeft] = useState("-50%");

  // After render, check if dropdown goes off screen and adjust
  useEffect(() => {
    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;

      if (rect.right > viewportWidth) {
        // How much it overflows on the right
        const overflow = rect.right - viewportWidth + 16; // 16px padding
        setAdjustedLeft(`calc(-50% - ${overflow}px)`);
      } else if (rect.left < 0) {
        // Overflows on the left
        setAdjustedLeft(`calc(-50% + ${Math.abs(rect.left) + 16}px)`);
      }
    }
  }, [sections]);

  const hasMultipleSections = sections.length > 1;

  const singleItems = sections[0]?.items || [];
  const totalItems = singleItems.length;

  let colClass = "grid-cols-1";
  if (totalItems > 6) colClass = "grid-cols-3";
  else if (totalItems > 3) colClass = "grid-cols-2";

  let multiColClass = "grid-cols-1";
  if (sections.length >= 3) multiColClass = "grid-cols-3";
  else if (sections.length === 2) multiColClass = "grid-cols-2";

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full bg-white shadow-2xl border-t-4 border-[#ff4d00] z-50 py-6 px-8"
      style={{
        left: adjustedLeft,
        transform: "translateX(-50%)",
        width: "max-content",
        maxWidth: "min(950px, 95vw)", // never exceed 95% of viewport
        minWidth: "280px",
      }}
    >
      {hasMultipleSections ? (
        // ── Multiple sections: category headings + items ──
        <div className={`grid ${multiColClass} gap-x-10 gap-y-6`}>
          {sections.map((section) => (
            <div key={section.category}>
              <h3 className="font-bold text-gray-900 text-[16px] mb-3 pb-1 border-b border-gray-200">
                {section.category}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    <span className="text-[#ff4d00] mt-[2px] text-[22px] leading-none">⊙</span>
                    <a
                      href={item.link}
                      className="text-gray-500 font-medium text-[16px] hover:text-[#ff4d00] transition-colors leading-snug"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        // ── Single section: heading + items in dynamic columns ──
        <>
          {sections[0]?.category && (
            <h3 className="font-bold text-gray-900 text-[12px] mb-4 pb-2 border-b border-gray-200">
              {sections[0].category}
            </h3>
          )}
          <div className={`grid ${colClass} gap-x-10 gap-y-3`}>
            {singleItems.map((item) => (
              <div key={item.label} className="flex items-start gap-2">
                <span className="text-[#ff4d00] mt-[2px] text-[22px] leading-none">⊙</span>
                <a
                  href={item.link}
                  className=" font-medium text-gray-500 text-[16px] hover:text-[#ff4d00] transition-colors leading-snug"
                >
                  {item.label}
                </a>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default NavDropdown;
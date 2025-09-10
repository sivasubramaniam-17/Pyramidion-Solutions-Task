import React from "react";
import EyebrowCTA from "./header/eyebrowcta";
import Heading from "./header/heading";
import Description from "./header/description";
import CTAButton from "./header/ctabutton";
import RatingBadge from "./header/rating";
import CTACardIllustration from "./header/ctacard";

function Header() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative">
      <div>
        <EyebrowCTA />
        <Heading />
        <Description />
        <CTAButton>Join Now</CTAButton>
        <RatingBadge />
      </div>

      <CTACardIllustration />
    </div>
  );
}

export default Header;

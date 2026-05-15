import RightArrowImg from "./assets/right-icon.png";

export default function Breadcrumb({ sizeFilter, colorFilter }) {
  return (
    <div className="mb-4 bg-gray-200 rounded-md">
      <ul className="flex items-center text-xl text-[#2E4053]">

        <li className="p-4">All</li>

        {sizeFilter && (
          <>
            <img src={RightArrowImg} className="w-5 h-5" />
            <li className="p-4 capitalize">{sizeFilter}</li>
          </>
        )}

        {colorFilter && (
          <>
            <img src={RightArrowImg} className="w-5 h-5" />
            <li className="p-4 capitalize">{colorFilter}</li>
          </>
        )}

      </ul>
    </div>
  );
}
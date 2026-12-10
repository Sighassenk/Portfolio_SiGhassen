import { useState } from "react";
import { Mail, Search } from "lucide-react";

import WindowWrapper from "#hoc/WindowWrapper.jsx";
import WindowControls from "#components/WindowControls.jsx";
import { asset, gallery, photosLinks } from "#constants/index.js";
import useWindowStore from "#Store/Window.js";
import clsx from "clsx";

const Photos = () => {
    const { openWindow } = useWindowStore();
    const [activeCategory, setActiveCategory] = useState("Library");

    const filteredGallery =
        activeCategory === "Library"
            ? gallery
            : gallery.filter(({ categories }) =>
                categories.includes(activeCategory)
            );

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos" />

                <div className="w-full flex justify-end items-center gap-3 text-gray-500">
                    <Mail className="icon" />
                    <Search className="icon" />
                </div>
            </div>

            <div className="flex w-full">
                <div className="sidebar">
                    <h2>Photos</h2>

                    <ul>
                        {photosLinks.map(({ id, icon, title }) => (
                            <li
                                key={id}
                                onClick={() => setActiveCategory(title)}
                                className={clsx(activeCategory === title ? "active" : "not-active")}
                            >
                                <img src={icon} alt={title} />
                                <p>{title}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="gallery">
                    <ul>
                        {filteredGallery.map(({ id, img }) => (
                            <li
                                key={id}
                                onClick={() =>
                                    openWindow("imgfile", {
                                        id,
                                        name: "Gallery image",
                                        icon: asset("/images/image.png"),
                                        kind: "file",
                                        fileType: "img",
                                        imageUrl: img,
                                    })
                                }
                            >
                                <img src={img} alt={`Gallery image ${id}`} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
const DATA_VERSION = "huangling-image-match-20260617";
const WYHL_IMAGE_BASE = "https://www.wyhl.cc/mediaLibrary/imageLibrary/images";
const WYHL_ARTICLE_IMAGE_BASE = "https://www.wyhl.cc/mediaLibrary/imageLibrary/image";

const officialImages = {
  heroVillage: `${WYHL_ARTICLE_IMAGE_BASE}/20230815/20230815011010_92666.jpg`,
  heroTerrace: `${WYHL_IMAGE_BASE}/20240603/20240603032922_76997.jpg`,
  heroAutumn: `${WYHL_IMAGE_BASE}/20231025/20231025025745_20802.jpg`,
  flowerSea: `${WYHL_IMAGE_BASE}/20230815/20230815022219_23040.jpg`,
  springField: `${WYHL_IMAGE_BASE}/20230815/20230815022954_46199.jpg`,
  skyView: `${WYHL_IMAGE_BASE}/20230815/20230815023411_31459.jpg`,
  oldStreet: `${WYHL_IMAGE_BASE}/20231024/20231024060559_40143.jpg`,
  bridge: `${WYHL_IMAGE_BASE}/20231024/20231024060547_60188.jpg`,
  night: `${WYHL_IMAGE_BASE}/20230802/20230802061538_39487.jpg`,
  autumn: `${WYHL_IMAGE_BASE}/20230815/20230815020719_13674.jpg`,
  terrace: `${WYHL_IMAGE_BASE}/20230815/20230815022555_59855.jpg`,
  cloud: `${WYHL_IMAGE_BASE}/20230812/20230812072817_69433.jpg`,
  huiFacade: `${WYHL_IMAGE_BASE}/20230814/20230814062754_46567.jpg`,
  oldGate: `${WYHL_IMAGE_BASE}/20230814/20230814063328_19047.jpg`,
  autumnCourtyard: `${WYHL_IMAGE_BASE}/20230816/20230816070017_72984.jpg`,
  autumnSunset: `${WYHL_IMAGE_BASE}/20241004/20241004005202_78491.jpg`,
  nightVillagePure: `${WYHL_IMAGE_BASE}/20250816/20250816090634_52091.jpg`,
  tiangjieAerial: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829074524_45007.jpg`,
  tiangjieRoof: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829074538_11005.jpg`,
  tiangjieVillageWide: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829075037_66181.jpg`,
  tiangjieValley: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829074440_84380.jpg`,
  autumnRoofs: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829074649_18959.png`,
  autumnVillage: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829074440_84380.jpg`,
  sunsetNight: `${WYHL_ARTICLE_IMAGE_BASE}/20230814/20230814064205_79249.jpg`,
  nightAerial: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829075018_93007.jpg`,
  nightVillage: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829075037_66181.jpg`,
  starRoof: `${WYHL_ARTICLE_IMAGE_BASE}/20240829/20240829075108_98214.jpg`,
};

const fallbackImage = officialImages.skyView;

const defaultSiteSettings = {
  filmTitle: "崖上古村 百花报春",
  filmCopy: "春风吹过梯田，花海漫上山坡，徽派屋檐在云雾里渐次展开。跟随镜头进入篁岭，看一座古村如何把四季酿成风景。",
  videoPoster: officialImages.flowerSea,
  videoSrc: "https://www.wyhl.cc/mediaLibrary/fileLibrary/20230817/20230817082907_50344.mp4",
};

const defaultSpots = [
  {
    id: "huangling-village",
    title: "篁岭古村",
    subtitle: "崖上人家，天街入云",
    heading: "沿着天街行走，看见一座长在山脊上的徽派古村",
    category: "古村天街",
    season: "四季皆宜，春秋氛围最佳",
    duration: "约 2-3 小时",
    route: "索道上站 - 天街 - 晒秋平台 - 古村观景台",
    tips: "从索道入园，沿天街、晒秋平台与古村巷陌慢行。",
    featured: true,
    address: "江西省上饶市婺源县江湾镇篁岭景区",
    coords: [29.325, 118.111],
    image: officialImages.tiangjieAerial,
    gallery: [officialImages.tiangjieRoof, officialImages.tiangjieVillageWide, officialImages.huiFacade, officialImages.oldGate],
    description:
      "篁岭古村依山而建，白墙黛瓦顺着山势层层抬升。天街串联屋檐、石阶、观景平台与山谷远景，让游客在行走中不断切换村落、梯田与云雾视角。",
    story:
      "这里最适合用步行去感受。沿着天街向前，近处是徽派屋檐、石板路与山居店铺，远处是层层梯田和青山。空间的高低变化让古村不像平地街区，而像一段不断展开的山水长卷。",
    highlights: ["崖上徽派古村", "天街慢行体验", "山谷与梯田观景", "适合建筑与风景摄影"],
  },
  {
    id: "huangling-spring",
    title: "梯田花海",
    subtitle: "春风上岭，万亩花田铺成金色山谷",
    heading: "油菜花顺着梯田展开，把春天送到古村屋檐下",
    category: "梯田花海",
    season: "3 月中旬至 4 月上旬",
    duration: "约 2 小时",
    route: "花海观景台 - 梯田步道 - 古村高处观景点",
    tips: "上午光线通透，适合在高处拍摄梯田、花海与村落全景。",
    featured: true,
    address: "江西省上饶市婺源县江湾镇篁岭景区",
    coords: [29.325, 118.111],
    image: officialImages.springField,
    gallery: [officialImages.springField, officialImages.skyView, officialImages.terrace, officialImages.flowerSea],
    description:
      "春季的篁岭以梯田花海最具辨识度。明黄花田沿山谷铺开，徽派民居点缀其间，远山与云雾让整个景区呈现出开阔、明亮而富有层次的春日气息。",
    story:
      "花海不是单一平面的颜色，而是顺着山势一层层向外展开。站在高处俯瞰，花田、村落、山路与远峰彼此交错，适合做第一眼就抓住人的春季主视觉。",
    highlights: ["春季油菜花海", "梯田层次丰富", "远山村落同框", "适合清晨和上午拍摄"],
  },
  {
    id: "huangling-autumn",
    title: "晒秋人家",
    subtitle: "红黄晒匾，把丰收挂上屋檐",
    heading: "晒秋不是摆拍，是篁岭山居生活延展出的民俗画面",
    category: "晒秋民俗",
    season: "9 月至 11 月",
    duration: "约 1.5-2.5 小时",
    route: "晒秋平台 - 古村屋檐 - 观景栈道",
    tips: "上午与傍晚适合拍摄晒匾色彩、屋檐线条和村落层次。",
    featured: true,
    address: "江西省上饶市婺源县江湾镇篁岭景区",
    coords: [29.325, 118.111],
    image: officialImages.autumnSunset,
    gallery: [officialImages.autumnSunset, officialImages.autumnRoofs, officialImages.autumnCourtyard],
    description:
      "晒秋是篁岭最鲜明的文化符号。辣椒、玉米、南瓜等作物铺在圆形晒匾里，与徽派民居的黑白灰形成浓烈对比，把山村丰收、日常生活与东方审美凝成一幅画。",
    story:
      "秋天的篁岭最有烟火气。晒匾在屋檐和窗台间铺开，红、黄、橙的农作物让古村突然明亮起来。它既是民俗景观，也是一种山居生活方式的视觉化表达。",
    highlights: ["篁岭代表性民俗", "色彩冲击强", "屋檐与晒匾同框", "适合人文风景摄影"],
  },
  {
    id: "huangling-night",
    title: "夜游山居",
    subtitle: "灯火亮起，天街把夜色留在山谷",
    heading: "入夜后的篁岭，换成另一种温柔而热闹的山居气质",
    category: "夜游山居",
    season: "夏秋夜游、节庆活动期间",
    duration: "约 1.5-2 小时",
    route: "天街夜景 - 山居灯火 - 观景平台",
    tips: "傍晚入园可衔接日景与夜景，适合拍摄灯火、街巷和山谷层次。",
    featured: false,
    address: "江西省上饶市婺源县江湾镇篁岭景区",
    coords: [29.325, 118.111],
    image: officialImages.nightVillagePure,
    gallery: [officialImages.nightVillagePure, officialImages.nightAerial, officialImages.tiangjieVillageWide, officialImages.starRoof],
    description:
      "夜色中的篁岭更有烟火气。灯光沿天街、屋檐和山谷展开，白天的徽派村落转为温暖的夜游场景，适合在傍晚之后继续感受山居、街巷与民俗活动。",
    story:
      "当天色从山谷退下去，天街灯火逐渐亮起。篁岭的夜游不是单纯看灯，而是把山居街巷、屋檐轮廓和远处山色连成一条温暖的游线。",
    highlights: ["天街灯火", "山居夜色", "适合傍晚衔接游览", "节庆氛围更明显"],
  },
];

function loadSpots() {
  try {
    const saved = localStorage.getItem("wuyuan-spots");
    if (!saved) return defaultSpots;

    const parsed = JSON.parse(saved);
    if (parsed?.version !== DATA_VERSION || !Array.isArray(parsed.spots) || !parsed.spots.length) {
      return defaultSpots;
    }

    return parsed.spots;
  } catch {
    return defaultSpots;
  }
}

function saveSpots(spots) {
  try {
    localStorage.setItem("wuyuan-spots", JSON.stringify({ version: DATA_VERSION, spots }));
  } catch {
    // The static page still works when storage is unavailable, such as strict file:// privacy modes.
  }
}

function loadSiteSettings() {
  try {
    const saved = localStorage.getItem("wuyuan-site-settings");
    if (!saved) return defaultSiteSettings;

    const parsed = JSON.parse(saved);
    if (parsed?.version !== DATA_VERSION || !parsed.settings) {
      return defaultSiteSettings;
    }

    return { ...defaultSiteSettings, ...parsed.settings };
  } catch {
    return defaultSiteSettings;
  }
}

function saveSiteSettings(settings) {
  try {
    localStorage.setItem("wuyuan-site-settings", JSON.stringify({ version: DATA_VERSION, settings }));
  } catch {
    // The static page still works when storage is unavailable, such as strict file:// privacy modes.
  }
}

function safeImages(spot) {
  const gallery = Array.isArray(spot.gallery) && spot.gallery.length ? spot.gallery : [];
  return [...new Set([spot.image, ...gallery].filter(Boolean))];
}

function setImageFallback(img) {
  img.addEventListener(
    "error",
    () => {
      if (img.src !== fallbackImage) img.src = fallbackImage;
    },
    { once: true },
  );
}

function setBackgroundImage(target, src) {
  const image = new Image();
  image.onload = () => {
    target.style.backgroundImage = `url("${src}")`;
  };
  image.onerror = () => {
    target.style.backgroundImage = `url("${fallbackImage}")`;
  };
  image.src = src || fallbackImage;
}

function spotDetailUrl(id) {
  return `detail.html?id=${encodeURIComponent(id)}`;
}

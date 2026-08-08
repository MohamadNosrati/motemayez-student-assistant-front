export const getOrbitGallery = (theme:any) => [
  {
    id: 1,
    position: "top-[16px] right-[-150px] md:top-[-91px] md:right-[-56px]",
    styles: "h-[36px] md:h-[91px] w-[210px] z-[9]",
    animation: "animate-float-slow",
    delay: "0s",
    parallax: 1.2,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rd-14f.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rb-2gc.png",
  },
  {
    id: 2,
    position: "top-[-16px] left-[-150px] md:top-[-73px] md:left-[-82px]",
    styles: "h-[36px] md:h-[119px] w-[124px] z-[9]",
    animation: "animate-float-medium",
    delay: "1.5s",
    parallax: -1.5,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rd-4es.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rc-32r.png",
  },
  {
    id: 3,
    position: "top-[100px] md:top-0 right-[-124px] bottom-0 m-auto",
    styles: "h-[36px] md:h-[101px] w-[84px] z-[9]",
    animation: "animate-float-reverse",
    delay: "0.5s",
    parallax: -1.2,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93ri-309.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rc-vl.png",
  },
  {
    id: 4,
    position: "bottom-[75px] left-[-113px] md:bottom-[90px]",
    styles: "h-[36px] md:h-[124px] w-[70px] z-[9]",
    animation: "animate-float-rotate",
    delay: "2s",
    parallax: 1.5,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93ri-309.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rc-2l9.png",
  },
  {
    id: 5,
    position: "left-[-70px] bottom-[-91px]",
    styles: "h-[36px] md:h-[93px] w-[82px] z-[9]",
    animation: "animate-float-slow",
    delay: "0s",
    parallax: 1.2,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rj-2o.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rd-2oz.png",
  },
  {
    id: 6,
    position: "right-[-42px] bottom-[-61px]",
    styles: "h-[36px] md:h-[82px] w-[100px] z-[9]",
    animation: "animate-float-medium",
    delay: "1.5s",
    parallax: -1.5,
    src: theme === "light" ? "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rj-x6.png" : "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rd-7p6.png",
  },
];

export const secondElems = (theme:any) => [
  {
    img: theme === "light" ? 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p67-3ys.png' : 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p69-2ov.png',
    title: 'آمادگی آزمون',
    sub: 'تمرین، نمونه سوال و مرور قبل از امتحان',
  },
  {
    img: theme === "light" ? 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p68-3l0.png' : 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p69-46l.png',
    title: 'پرسش و پاسخ فوری',
    sub: 'دریافت پاسخ در هر زمان از شبانه‌روز',
  },
  {
    img: theme === "light" ? 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p69-fm.png' : 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p6a-2w0.png',
    title: 'حل تمرین',
    sub: 'حل مرحله‌به‌مرحله سوالات ریاضی، فیزیک و شیمی',
  },
  {
    img: theme === "light" ? 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p69-7h2.png' : 'https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p6a-7mf.png',
    title: 'آموزش مفاهیم',
    sub: 'توضیح ساده و قابل فهم مباحث درسی',
  },
]


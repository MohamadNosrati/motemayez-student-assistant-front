import React from 'react'
import ShinyButton from './ShinyButton'
import { secondElems } from '../../lib/config/helpers'

export default function SecondSection({ secondSectionRef, scrollProgress, myTheme }:any) {
  return (
        <div className="absolute inset-0 flex items-center justify-center z-[30] flex flex-col" ref={secondSectionRef}
            style={{
                // opacity: Math.max(0, (scrollProgress - 0.7) / 0.3),
                transform: `translateY(${60 - scrollProgress * 60}px)`,
                transition: "all .3s ease",

                opacity: scrollProgress >= 0.7 ? Math.max(0, (scrollProgress - 0.7) / 0.3) : 0,
                pointerEvents: scrollProgress >= 0.7 ? "auto" : "none",
            }}
        >
            <div className="w-[89%] max-w-[1200px] mx-auto grid grid-cols-12 items-center mb-[32px] md:mb-[64px]">
                <div className="col-span-12 md:col-span-9">
                    <p className={`${myTheme === "light" ? "text-[#404040]" : "text-white"} hidden md:block mb-[24px] text-[48px] font-bold leading-[51px]`}>
                        <span className="text-[#7475E1]">هوش مصنوعی</span>
                        {' '}
                      برای موفقیت تحصیلی شما
                    </p>
                    <p className={`mb-[24px] md:mb-[32px] text-[20px] font-normal ${myTheme === "light" ? "text-[#404040]" : "text-[#FFFFFF]"} hidden md:block leading-[38px]`}>
                        با دستیار هوشمند دانش‌آموز، پاسخ سوالات خود را دریافت کنید، نقاط ضعف خود را شناسایی کنید و با اطمینان بیشتری درس بخوانید.
                    </p>

                    <p className={`text-[#7475E1] text-center md:hidden mb-[4px] text-[24px] font-bold leading-[51px]`}>
                        <span className={`${myTheme === "light" ? "text-[#404040]" : "text-white"}`}> درس خوندن،  </span>
                        {' '}
                      هوشمندتر از همیشه
                    </p>
                    <p className={`mb-[32px] text-[16px] font-normal ${myTheme === "light" ? "text-[#404040]" : "text-[#FFFFFF]"} text-center md:hidden leading-[38px]`}>
                        سوالات درسی خود را بپرسید و با اطمینان بیشتری یاد بگیرید.
                    </p>

                    <ShinyButton myTheme={myTheme} txt={'بزن بریم'} />
                </div>

                <div className="hidden md:block col-span-3 text-left">
                    {myTheme === "light" ? <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq65tb92-1rx.png" className="max-h-[287px]" alt="" /> : <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq65tb90-1sh.png" className="max-h-[287px]" alt="" />}
                </div>
            </div>
            <div className="relative w-full">
                <div className="w-[89%] max-w-[1200px] mx-auto grid grid-cols-12 items-start gap-[8px] md:gap-[16px] md:gap-[40px] relative">
                    {
                        secondElems(myTheme).map((v, i) => (
                            <div className="col-span-6 md:col-span-3 flex flex-col items-center gap-[4px] md:gap-[12px] text-center" key={i}>
                                <img src={v.img} alt="" className="w-full h-auto max-h-[70px] md:max-h-[80px] object-contain" />
                                <p className={`text-[14px] md:text-[16px] leading-[24px] font-semibold ${myTheme === "light" ? "text-[#404040]" : "text-[#F4F0FF]"}`}>{v.title}</p>
                                <p className={`hidden md:block text-[16px] leading-[24px] font-normal ${myTheme === "light" ? "text-[#404040B2]" : "text-[#EFEDFDB2]"}`}>{v.sub}</p>
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className="flex items-center justify-center absolute left-[8px] bottom-[8px] border border-solid border-[#ffffff20] rounded-[6px] z-[-1]">
                <a referrerPolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=743797&Code=7Jj5eUaZQclecTIfHbjI8W2KIyTblnvX'><img referrerPolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=743797&Code=7Jj5eUaZQclecTIfHbjI8W2KIyTblnvX' alt='' style={{ cursor: 'pointer' }}  /></a>
            </div>
        </div>
  )
}

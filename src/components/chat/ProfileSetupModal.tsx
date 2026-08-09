import { useEffect, useMemo, useState } from "react";
import {
  profileSetupAvatars,
  profileSetupGrades,
  profileSetuproles,
} from "../../lib/config/chatHelpers";
import MyDropdown from "./MyDropDown";
import { CModal } from "./CModal";

export default function ProfileSetupModal({ showModal, setShowModal }: any) {
  const [role, setRole] = useState(null);
  const [grade, setGrade] = useState(1);
  const [gender, setGender] = useState("boy");

  useEffect(() => {
    const images = Object.values(profileSetupAvatars).flatMap((v) => [
      v.primary,
      v.middle,
      v.high,
    ]);
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const avatarImage = useMemo(() => {
    if (!grade || !gender) return null;
    if (grade <= 6) {
      return profileSetupAvatars[gender as keyof typeof profileSetupAvatars]
        .primary;
    }
    if (grade <= 9) {
      return profileSetupAvatars[gender as keyof typeof profileSetupAvatars]
        .middle;
    }
    return profileSetupAvatars[gender as keyof typeof profileSetupAvatars].high;
  }, [grade, gender]);
  useEffect(() => {
    if (grade < 10) {
      setRole(null);
    }
  }, [grade]);

  const [displayImage, setDisplayImage] = useState(avatarImage);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!avatarImage) return;
    setVisible(false);
    const timer = setTimeout(() => {
      setDisplayImage(avatarImage);
      setVisible(true);
    }, 180);
    return () => clearTimeout(timer);
  }, [avatarImage]);
  // ***************************** SERVER
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const profile = { grade, role, gender, avatar: avatarImage };
    localStorage.setItem("profileSetup", JSON.stringify(profile));
    setShowModal(false);
  };
  useEffect(() => {
    const saved = localStorage.getItem("profileSetup");
    if (!saved) return;
    const profile = JSON.parse(saved);
    setGrade(profile.grade);
    setRole(profile.role);
    setGender(profile.gender);
  }, []);

  return (
    <CModal
      open={showModal}
      onClose={() => {
        setShowModal(false);
      }}
      maxw="768px"
      className="bg-[#FFFFFF] rounded-[22px] shadow-[0px_1px_3px_1px_#00000026,0px_1px_2px_0px_#0000004D] overflow-hidden"
    >
      <div className="overflow-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch overflow-hidden gap-0!">
          <div className="p-[24px] sm:p-[32px] bg-[#FFFFFF]">
            <p className="text-[#404040] text-[14px] leading-[24px] font-medium">
              مشخصات تحصیلی
            </p>
            <p className="text-[#7F7F7F] text-[12px] leading-[16px] font-normal mb-[16px]">
              رشته و پایه‌ات رو انتخاب کن.
            </p>
            <form action="" onSubmit={handleSubmit}>
              <div className="mb-[16px]">
                <p className="text-[#404040] text-[14px] leading-[20px] font-medium mb-[13px]">
                  پایه تحصیلی
                </p>
                <MyDropdown
                  items={profileSetupGrades}
                  value={grade}
                  onChange={setGrade}
                  placeholder="انتخاب پایه"
                />
              </div>
              <div>
                <p className="text-[#404040] text-[14px] leading-[20px] font-medium mb-[13px]">
                  رشته تحصیلی
                </p>
                <div className="relative">
                  <MyDropdown
                    items={profileSetuproles}
                    value={role}
                    onChange={setRole}
                    placeholder="انتخاب رشته"
                    disabled={grade < 10}
                  />
                </div>
              </div>
              <div className="pt-[18px] pb-[16px]">
                <p className="text-[#404040] text-[14px] leading-[20px] font-medium mb-[4px]">
                  یه عکس برای پروفایلت انتخاب کن
                </p>
                <p className="text-[#7F7F7F] text-[12px] leading-[20px] font-normal mb-[16px]">
                  با یه تصویر دلخواه، پروفایلت رو منحصربه‌فرد کن.
                </p>
                <div className="grid grid-cols-2 gap-[16px] justify-center">
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="boy"
                      checked={gender === "boy"}
                      onChange={(e) => setGender(e.target.value)}
                      className="hidden peer"
                    />
                    <div className="border border-solid border-[#EDEDED] rounded-[18px] flex items-center justify-center p-[16px] transition-colors duration-200 hover:border-[#706FCB] peer-checked:border-[#706FCB]">
                      <div className="relative border-[4px] border-solid border-[#F2F2FC] w-[90px] h-[90px] min-w-[90px] rounded-full overflow-hidden flex items-center justify-center pt-[6px]">
                        <img
                          src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqwe8909-6b2.png"
                          className="w-full h-full object-contain"
                          alt=""
                        />
                      </div>
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="girl"
                      checked={gender === "girl"}
                      onChange={(e) => setGender(e.target.value)}
                      className="hidden peer"
                    />
                    <div className="border border-solid border-[#EDEDED] rounded-[18px] flex items-center justify-center p-[16px] transition-colors duration-200 hover:border-[#706FCB] peer-checked:border-[#706FCB]">
                      <div className="relative border-[4px] border-solid border-[#F2F2FC] w-[90px] h-[90px] min-w-[90px] rounded-full overflow-hidden flex items-center justify-center pt-[6px]">
                        <img
                          src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqz1hicw-30z.png"
                          className="w-full h-full object-contain"
                          alt=""
                        />
                      </div>
                    </div>
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className="bg-[#7C7BE2] rounded-[8px] border-0 border-none min-h-[44px] w-full flex items-center justify-center text-[#FBFBFF] font-medium text-[14px] leading-[20px] outline-none hover:bg-[#706FCB] disabled:bg-[#4250DB4D] disabled:cursor-not-allowed disabled:hover:bg-[#4250DB4D] transition-colors duration-200 cursor-pointer"
                disabled={!grade || !gender || (grade >= 10 && !role)}
              >
                بزن بریم
              </button>
            </form>
          </div>
          <div className="bg-[linear-gradient(270deg,_#EBEBFB_0%,_#F2F2FC_100%)] hidden md:flex items-center justify-center p-[10px]">
            <img
              src={displayImage as string}
              alt=""
              className={`max-w-full h-auto object-contain transition-all duration-300 max-h-[500px] ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
            />
          </div>
        </div>
      </div>
    </CModal>
  );
}

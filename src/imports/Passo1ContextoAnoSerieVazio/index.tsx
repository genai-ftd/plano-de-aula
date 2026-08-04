import svgPaths from "./svg-v2meuli8g1";
import imgCriarPlanoDeAula from "./3a9cacc3b10b5e5bddb9537c5b743a14cc5f1efc.png";
type AddMinusInputMinimumProps = {
  className?: string;
  assistive?: boolean;
  assistiveText?: string;
  label?: boolean;
  labelText?: string;
  required?: boolean;
};

function AddMinusInputMinimum({ className, assistive = true, assistiveText = "Assistive text", label = true, labelText = "Label", required = true }: AddMinusInputMinimumProps) {
  return (
    <div className={className || "relative w-[385px]"} data-name="Add/Minus Input/minimum">
      <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <div className="[word-break:break-word] content-stretch flex font-['Plus_Jakarta_Sans:semibold',sans-serif] items-start leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[14px] w-full whitespace-nowrap">
          {label && (
            <p className="relative shrink-0" style={{ fontFeatureSettings: '"liga" 0' }}>
              {labelText}
            </p>
          )}
          {required && (
            <p className="relative shrink-0" style={{ fontFeatureSettings: '"liga" 0' }}>
              *
            </p>
          )}
        </div>
        <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Input / Increment">
          <button className="bg-[#e7dfee] cursor-pointer h-[48px] relative rounded-bl-[8px] rounded-tl-[8px] shrink-0 w-[40px]" data-name="_Button / Add">
            <div aria-hidden className="absolute border border-[#bab0c3] border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-tl-[8px]" />
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                  <div className="absolute inset-[46.25%_15%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="1.5" preserveAspectRatio="none" viewBox="0 0 14 1.5" width="14">
                      <path d={svgPaths.pfc4e680} fill="#A096A9" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="bg-[#fffcff] flex-[1_0_0] min-w-px relative self-stretch" data-name="_Input">
            <div aria-hidden className="absolute border-[#bab0c3] border-b border-solid border-t inset-0 pointer-events-none" />
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
                <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-name="Content">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] min-w-px not-italic overflow-hidden relative text-[#0d0712] text-[14px] text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
                    0
                  </p>
                </div>
              </div>
            </div>
          </div>
          <button className="bg-[#4e008e] cursor-pointer h-[48px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[40px]" data-name="_Button / Add">
            <div aria-hidden className="absolute border border-[#4e008e] border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                  <div className="absolute inset-[15%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
                      <path d={svgPaths.pf3bcd80} fill="#FFFCFF" id="Vector" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
        {assistive && (
          <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[12px] w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
            {assistiveText}
          </p>
        )}
      </div>
    </div>
  );
}
type StepsComplementosProps = {
  className?: string;
  state?: "selected" | "unfilled";
};

function StepsComplementos({ className, state = "selected" }: StepsComplementosProps) {
  const isUnfilled = state === "unfilled";
  return (
    <div className={className || `relative rounded-[100000px] size-[40px] ${isUnfilled ? "" : "bg-[#8600f4]"}`}>
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
          <p className={`[word-break:break-word] leading-[1.52] not-italic relative shrink-0 text-[20px] text-center w-full ${isUnfilled ? 'font-["Poppins:regular",sans-serif] text-[#887e91]' : 'font-["Poppins:semibold",sans-serif] text-[#fffcff]'}`}>1</p>
        </div>
      </div>
      {isUnfilled && <div aria-hidden className="absolute border-2 border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />}
    </div>
  );
}

function CircleQuestionRegular({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-name="circle-question-regular">
      <div className="absolute inset-[6.25%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="21" preserveAspectRatio="none" viewBox="0 0 21 21" width="21">
          <path d={svgPaths.p31f60270} fill="#494150" id="Vector" />
        </svg>
      </div>
    </div>
  );
}
type NavigatorsProps = {
  className?: string;
  action?: "help";
  state?: "default" | "hover";
};

function Navigators({ className, action = "help", state = "default" }: NavigatorsProps) {
  return (
    <div className={className || `overflow-clip relative rounded-[800px] size-[32px] ${action === "help" && state === "hover" ? "bg-[#e7dfee]" : ""}`}>
      <CircleQuestionRegular className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" />
    </div>
  );
}
type SearchTabsBtnProps = {
  className?: string;
  state?: "Default" | "Hover" | "Selected";
};

function SearchTabsBtn({ className, state = "Default" }: SearchTabsBtnProps) {
  const isSelected = state === "Selected";
  return (
    <div className={className || `overflow-clip relative rounded-[8px] size-[28px] ${isSelected ? "" : state === "Hover" ? "bg-[#004a78] cursor-pointer" : "bg-[#3c3c3c]"}`} style={isSelected ? { backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(90deg, rgb(0, 74, 120) 0%, rgb(0, 74, 120) 100%)" } : undefined}>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2" data-name="Search Tabs Icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
          <g id="Search Tabs Icon">
            <path d="M4 6L8 10L12 6" id="Shape" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TabTitle() {
  return <div className="absolute contents left-[85.32px] top-[16.88px]" data-name="tab-title" />;
}

function Tab() {
  return (
    <div className="absolute contents left-[32px] top-[9px]" data-name="tab">
      <div className="absolute h-[38.25px] left-[32px] top-[9px] w-[310.25px]" data-name="tab">
        <svg className="absolute block inset-0 size-full" fill="none" height="38.25" preserveAspectRatio="none" viewBox="0 0 310.25 38.25" width="310.25">
          <path d={svgPaths.p2a005680} fill="#202124" id="tab" />
        </svg>
      </div>
      <TabTitle />
      <div className="absolute h-[8.921px] left-[308.41px] top-[23.73px] w-[9.61px]" data-name="tab-close-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="8.92107" preserveAspectRatio="none" viewBox="0 0 9.61028 8.92107" width="9.61028">
          <path d={svgPaths.pf213500} fill="white" id="tab-close-icon" />
        </svg>
      </div>
    </div>
  );
}

function TabTitle1() {
  return <div className="absolute contents left-[322.57px] top-[16.88px]" data-name="tab-title" />;
}

function Tab1() {
  return (
    <div className="absolute contents left-[269.25px] top-[9px]" data-name="tab">
      <div className="absolute h-[38.25px] left-[269.25px] top-[9px] w-[310.25px]" data-name="tab">
        <svg className="absolute block inset-0 size-full" fill="none" height="38.25" preserveAspectRatio="none" viewBox="0 0 310.25 38.25" width="310.25">
          <path d={svgPaths.p2a005680} fill="#35363A" id="tab" />
        </svg>
      </div>
      <TabTitle1 />
      <div className="absolute h-[8.921px] left-[545.66px] top-[23.73px] w-[9.61px]" data-name="tab-close-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="8.92107" preserveAspectRatio="none" viewBox="0 0 9.61028 8.92107" width="9.61028">
          <path d={svgPaths.pf213500} fill="white" id="tab-close-icon" />
        </svg>
      </div>
    </div>
  );
}

function TabsBar() {
  return (
    <div className="absolute contents inset-[0_0_45.06%_0]" data-name="tabs-bar">
      <div className="absolute bg-[#202124] inset-[0_0_47.33%_0]" data-name="background" />
      <div className="absolute left-[579.5px] size-[13.5px] top-[21.38px]" data-name="new-tab-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="13.5" preserveAspectRatio="none" viewBox="0 0 13.5 13.5" width="13.5">
          <path d={svgPaths.p12184400} fill="#BEC1C5" id="new-tab-icon" />
        </svg>
      </div>
      <Tab />
      <Tab1 />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute contents inset-[52.67%_0_0.92%_0]" data-name="background">
      <div className="absolute bg-[#35363a] inset-[52.67%_0_0.92%_0]" data-name="background" />
      <div className="absolute bg-[#282828] inset-[98.45%_0_0.92%_0]" data-name="separator" />
    </div>
  );
}

function Actions() {
  return (
    <div className="absolute contents left-[17.44px] top-[60.19px]" data-name="actions">
      <div className="absolute h-[13.816px] left-[17.44px] top-[60.29px] w-[14.625px]" data-name="back-arrow-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="13.8164" preserveAspectRatio="none" viewBox="0 0 14.625 13.8164" width="14.625">
          <path clipRule="evenodd" d={svgPaths.p1cbcc380} fill="#F1F3F4" fillRule="evenodd" id="back-arrow-icon" />
        </svg>
      </div>
      <div className="absolute flex h-[13.816px] items-center justify-center left-[53.44px] top-[60.29px] w-[14.625px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[13.816px] relative w-[14.625px]" data-name="forward-arrow-icon">
            <svg className="absolute block inset-0 size-full" fill="none" height="13.8164" preserveAspectRatio="none" viewBox="0 0 14.625 13.8164" width="14.625">
              <path clipRule="evenodd" d={svgPaths.p1cbcc380} fill="#86888A" fillRule="evenodd" id="forward-arrow-icon" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute h-[14.625px] left-[89.44px] top-[60.19px] w-[15.188px]" data-name="refresh-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.625" preserveAspectRatio="none" viewBox="0 0 15.1875 14.625" width="15.1875">
          <path d={svgPaths.p6757580} fill="#F1F3F4" id="refresh-icon" />
        </svg>
      </div>
    </div>
  );
}

function AddressBar() {
  return (
    <div className="absolute contents left-[8.89%] right-[3.62%] top-[47px]" data-name="address-bar">
      <div className="absolute bg-[#202124] h-[31.5px] left-[121.5px] right-[49.5px] rounded-[15.75px] top-[47px]" data-name="address-bar-background" />
      <div className="absolute h-[11.813px] left-[137.25px] top-[57.13px] w-[9px]" data-name="secure-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="11.8125" preserveAspectRatio="none" viewBox="0 0 9 11.8125" width="9">
          <path clipRule="evenodd" d={svgPaths.p2f717970} fill="#EAEAEA" fillRule="evenodd" id="secure-icon" />
        </svg>
      </div>
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute contents inset-[52.67%_0_0.92%_0]" data-name="toolbar">
      <Background />
      <Actions />
      <AddressBar />
      <div className="absolute h-[14.625px] right-[23.06px] top-[60.3px] w-[3.375px]" data-name="menu-icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.625" preserveAspectRatio="none" viewBox="0 0 3.375 14.625" width="3.375">
          <g id="menu-icon">
            <path d={svgPaths.p2a0fc500} fill="#F1F3F4" />
            <path d={svgPaths.p8d56200} fill="#F1F3F4" />
            <path d={svgPaths.p22b54400} fill="#F1F3F4" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-[55.25px] size-[16px] top-[19px]">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="Frame 238243">
          <rect fill="#FF7500" height="16" id="Rectangle 6474" rx="2" width="16" />
          <path d={svgPaths.p356a4e00} fill="white" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-[293.25px] size-[16px] top-[19px]">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="Frame 238244">
          <rect fill="#FF7500" height="16" id="Rectangle 6474" rx="2" width="16" />
          <path d={svgPaths.p356a4e00} fill="white" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function HeaderUrl() {
  return (
    <div className="h-[86px] relative shrink-0 w-full" data-name="HEADER URL">
      <TabsBar />
      <Toolbar />
      <div className="absolute h-[58.5px] left-[83.25px] top-[2.25px] w-[76.5px]" data-name="CleanShot 2020-02-25 at 15.02 1" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[160px] not-italic text-[#f3f6f8] text-[13.5px] top-[64px] whitespace-nowrap">
        <p className="leading-[normal]">{`https://ux.souionica.com.br/plano-adaptativo`}</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[317.5px] not-italic text-[#f3f6f8] text-[16px] top-[26.5px] whitespace-nowrap">
        <p className="leading-[normal]">Criar plano de aula | iônica</p>
      </div>
      <Frame />
      <Frame1 />
      <SearchTabsBtn className="absolute bg-[#3c3c3c] left-[11px] overflow-clip rounded-[8px] size-[28px] top-[9px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[80.25px] not-italic text-[#f3f6f8] text-[16px] top-[27.5px] whitespace-nowrap">
        <p className="leading-[normal]">Home | Colégio iônica</p>
      </div>
    </div>
  );
}

function LineAndIcone() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_14.92%_15%_15.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.9994" preserveAspectRatio="none" viewBox="0 0 13.9994 13.9994" width="13.9994">
            <path d={svgPaths.p2f922a30} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#8600f4] text-[16px] whitespace-nowrap">Criar plano de aula</p>
    </div>
  );
}

function LineAndIcone1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_14.92%_15%_15.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.9994" preserveAspectRatio="none" viewBox="0 0 13.9994 13.9994" width="13.9994">
            <path d={svgPaths.p2f922a30} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] whitespace-nowrap">Histórico</p>
    </div>
  );
}

function LineAndIcone2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_14.92%_15%_15.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.9994" preserveAspectRatio="none" viewBox="0 0 13.9994 13.9994" width="13.9994">
            <path d={svgPaths.p2f922a30} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] whitespace-nowrap">Planos salvos</p>
    </div>
  );
}

function LineAndIcone3() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_14.92%_15%_15.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.9994" preserveAspectRatio="none" viewBox="0 0 13.9994 13.9994" width="13.9994">
            <path d={svgPaths.p2f922a30} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] whitespace-nowrap">Perfis de aprendizagem</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="col-1 content-stretch flex items-start ml-0 mt-0 relative row-1 w-[1318px]">
      <div className="flex-[1_0_0] min-w-px relative" data-name="Tab">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[32px] items-center relative size-full">
            <div className="h-[32px] relative shrink-0" data-name="Tab - states">
              <div className="flex flex-col items-center size-full">
                <div className="content-stretch flex flex-col gap-[4px] items-center relative size-full">
                  <LineAndIcone />
                  <div className="h-0 relative shrink-0 w-full" data-name="indicator">
                    <div className="absolute inset-[-1px_0]">
                      <svg className="block size-full" fill="none" height="2" preserveAspectRatio="none" viewBox="0 0 185 2" width="185">
                        <path d="M0 1H185" id="indicator" stroke="#8600F4" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0" data-name="Tab - states">
              <div className="flex flex-col items-center size-full">
                <div className="content-stretch flex flex-col gap-[4px] items-center relative size-full">
                  <LineAndIcone1 />
                </div>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0" data-name="Tab - states">
              <div className="flex flex-col items-center size-full">
                <div className="content-stretch flex flex-col gap-[4px] items-center relative size-full">
                  <LineAndIcone2 />
                </div>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0" data-name="Tab - states">
              <div className="flex flex-col items-center size-full">
                <div className="content-stretch flex flex-col gap-[4px] items-center relative size-full">
                  <LineAndIcone3 />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Navigators className="overflow-clip relative rounded-[800px] shrink-0 size-[32px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <Frame9 />
    </div>
  );
}

function Frame2() {
  return <div className="col-1 h-[45.926px] ml-[835.49px] mt-0 relative row-1 w-0" />;
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-[32px] items-center min-w-px relative">
      <p className="[word-break:break-word] bg-center bg-clip-text bg-cover bg-no-repeat font-['Poppins:regular',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[40px] text-[transparent] w-[387px]" style={{ backgroundImage: `url("${imgCriarPlanoDeAula}")` }}>
        Criar plano de aula
      </p>
      <div className="overflow-clip relative rounded-[800px] shrink-0 size-[32px]" data-name="NAVIGATORS">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-name="circle-info-regular-full 1">
          <div className="absolute inset-[10%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" height="19.2" preserveAspectRatio="none" viewBox="0 0 19.2 19.2" width="19.2">
              <path d={svgPaths.p27ab6c00} fill="#494150" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="col-1 content-stretch flex items-center ml-0 mt-[45.93px] relative row-1 w-[1318px]">
      <Frame7 />
      <div className="bg-[#e7dfee] h-[40px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[24px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#a096a9] text-[14px] tracking-[0.25px] whitespace-nowrap">Continuar</p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
              <div className="absolute inset-[19.99%_9.99%_20.03%_10%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="11.9957" preserveAspectRatio="none" viewBox="0 0 16.0016 11.9957" width="16.0016">
                  <path d={svgPaths.p1eef600} fill="#A096A9" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[32px] place-items-start relative row-1">
      <Frame2 />
      <Frame8 />
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group2 />
      <Group />
    </div>
  );
}

function Step() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="step">
      <StepsComplementos className="bg-[#8600f4] relative rounded-[100000px] shrink-0 size-[40px]" />
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Preparar
      </p>
    </div>
  );
}

function StepIndicator() {
  return (
    <div className="h-full min-h-[52px] relative shrink-0 w-[40px]" data-name="Step indicator">
      <div className="absolute inset-[-1.02%_0]">
        <svg className="block size-full" fill="none" height="100" preserveAspectRatio="none" viewBox="0 0 40 100" width="40">
          <g id="Step indicator">
            <path d="M20 1L20 99" id="Vector 2" stroke="#8600F4" strokeLinecap="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function StepContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-[52px] relative w-full" data-name="Step container">
      <StepIndicator />
      <div className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#494150] text-[14px] w-[125px] whitespace-pre-wrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52] mb-0">{`Ano ou série, `}</p>
        <p className="leading-[1.52]">componente e duração das aulas</p>
      </div>
    </div>
  );
}

function Steps1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-[96px] relative w-full z-[3]" data-name="steps">
      <Step />
      <StepContainer />
    </div>
  );
}

function Step1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="step">
      <div className="relative rounded-[100000px] shrink-0 size-[40px]" data-name="Steps - complementos">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#887e91] text-[20px] text-center w-full">2</p>
          </div>
        </div>
        <div aria-hidden className="absolute border-2 border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
      </div>
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Definir
      </p>
    </div>
  );
}

function StepIndicator1() {
  return (
    <div className="h-full min-h-[52px] relative shrink-0 w-[40px]" data-name="Step indicator">
      <div className="absolute inset-[-1.02%_0]">
        <svg className="block size-full" fill="none" height="100" preserveAspectRatio="none" viewBox="0 0 40 100" width="40">
          <g id="Step indicator">
            <path d="M20 1L20 99" id="Vector 2" stroke="#887E91" strokeLinecap="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function StepContainer1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-[52px] relative w-full" data-name="Step container">
      <StepIndicator1 />
      <div className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#494150] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52] mb-0">Temas e habilidades</p>
        <p className="leading-[1.52]">BNCC trabalhadas</p>
      </div>
    </div>
  );
}

function Steps2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-[96px] relative w-full z-[2]" data-name="steps">
      <Step1 />
      <StepContainer1 />
    </div>
  );
}

function Step2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="step">
      <div className="relative rounded-[100000px] shrink-0 size-[40px]" data-name="Steps - complementos">
        <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#887e91] text-[20px] text-center w-full">3</p>
          </div>
        </div>
        <div aria-hidden className="absolute border-2 border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
      </div>
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Adaptar
      </p>
    </div>
  );
}

function StepIndicator2() {
  return <div className="relative self-stretch shrink-0 w-[40px]" data-name="Step indicator" />;
}

function StepContainer2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Step container">
      <StepIndicator2 />
      <div className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#494150] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52] mb-0 whitespace-pre">{`Inclusão e `}</p>
        <p className="leading-[1.52] whitespace-pre">recursos</p>
      </div>
    </div>
  );
}

function Steps3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full z-[1]" data-name="steps">
      <Step2 />
      <StepContainer2 />
    </div>
  );
}

function Steps() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[378px] isolate items-start relative shrink-0 w-[181px]" data-name="Steps">
      <Steps1 />
      <Steps2 />
      <Steps3 />
    </div>
  );
}

function Body() {
  return (
    <div className="absolute bottom-[-0.07px] content-stretch flex flex-col items-start left-0 px-[8px] py-[24px] top-0 w-[215px]" data-name="Body">
      <Steps />
    </div>
  );
}

function Frame6() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[1.36] not-italic relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Poppins:semibold',sans-serif] min-w-px relative text-[#0d0712] text-[18px]">Preparar</p>
      <p className="font-['Plus_Jakarta_Sans:regular',sans-serif] relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        * Campos obrigatórios
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pt-[8px] relative shrink-0 w-full">
      <Frame6 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[12.5%_0_15%_0]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="14.5" preserveAspectRatio="none" viewBox="0 0 20 14.5" width="20">
            <path d={svgPaths.pe727b00} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Ano/Série*</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container1 />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <div className="overflow-clip relative size-[20px]" data-name="Dropdown Icon">
                <div className="absolute inset-[36.26%_21.2%_31.24%_21.32%]" data-name="Vector">
                  <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 11.4957 6.5" width="11.4957">
                    <path d={svgPaths.p190e6100} fill="#8600F4" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="opacity-80 relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pl-[16px] pr-[64px] py-[8px] relative size-full">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.52] min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
          Ensino Fundamental
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">1º Ano</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">2º Ano</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">3º Ano</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">4º Ano</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">5º Ano</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">6º Ano</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">7º Ano</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">8º Ano</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.36]">9º Ano</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex gap-[8px] items-start pb-[16px] pl-[16px] pr-[64px] pt-[8px] relative size-full">
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container4 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container5 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container6 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container7 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container8 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container9 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container10 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container11 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container12 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="opacity-80 relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start pl-[16px] pr-[64px] py-[8px] relative size-full">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.52] min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
          Ensino Médio
        </p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[0px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p>
          <span className="leading-[1.36] text-[12px]">1</span>
          <span className="[word-break:break-word] font-['Poppins:SemiBold',sans-serif] leading-[1.36] not-italic text-[9.030000000000001px] tracking-[0.25px]">a</span>
          <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[1.36] text-[7.74px]" style={{ fontFeatureSettings: '"liga" 0' }}>{` `}</span>
          <span className="leading-[1.36] text-[12px]">Série</span>
        </p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[0px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p>
          <span className="leading-[1.36] text-[12px]">2</span>
          <span className="[word-break:break-word] font-['Poppins:SemiBold',sans-serif] leading-[1.36] not-italic text-[9.030000000000001px] tracking-[0.25px]">a</span>
          <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[1.36] text-[7.74px]" style={{ fontFeatureSettings: '"liga" 0' }}>{` `}</span>
          <span className="leading-[1.36] text-[12px]">Série</span>
        </p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-start pb-[4px] pt-[2px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#494150] text-[0px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p>
          <span className="leading-[1.36] text-[12px]">3</span>
          <span className="[word-break:break-word] font-['Poppins:SemiBold',sans-serif] leading-[1.36] not-italic text-[9.030000000000001px] tracking-[0.25px]">a</span>
          <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[1.36] text-[7.74px]" style={{ fontFeatureSettings: '"liga" 0' }}>{` `}</span>
          <span className="leading-[1.36] text-[12px]">Série</span>
        </p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex gap-[8px] items-start pb-[16px] pl-[16px] pr-[64px] pt-[8px] relative size-full">
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container15 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container16 />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcff] h-[40px] relative rounded-[100000px] shrink-0" data-name="Chips - Filter">
          <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[100000px]" />
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
              <Container17 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Accordion() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1088 1" width="1088">
            <path d="M0.5 0.5H1087.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container />
      <Container2 />
      <Container3 />
      <Container13 />
      <Container14 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1088 1" width="1088">
            <path d="M0.5 0.5H1087.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_10%_9.18%_10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.1648" preserveAspectRatio="none" viewBox="0 0 16 15.1648" width="16">
            <path d={svgPaths.p7c43bf0} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#494150] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Componente curricular*</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container19 />
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown Icon">
            <div className="absolute inset-[36.26%_21.2%_31.24%_21.32%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="6.5" preserveAspectRatio="none" viewBox="0 0 11.4957 6.5" width="11.4957">
                <path d={svgPaths.p190e6100} fill="#494150" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[18px] items-start relative shrink-0 w-full">
      <AddMinusInputMinimum assistiveText="Ex.: 2 aulas de 30 minutos geram um roteiro de 60 minutos " className="flex-[1_0_0] min-w-px relative" labelText="Quantidade de aulas" />
      <AddMinusInputMinimum assistive={false} className="flex-[1_0_0] min-w-px relative" labelText="Duração da aula (minutos)" />
    </div>
  );
}

function Body1() {
  return (
    <div className="absolute bottom-[-0.07px] content-stretch flex flex-col gap-[24px] items-end left-[215px] px-[8px] py-[24px] top-0 w-[1103px]" data-name="Body">
      <Frame5 />
      <Accordion />
      <div className="relative shrink-0 w-full" data-name="Accordion">
        <div className="content-stretch flex flex-col items-start relative size-full">
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-0.5px_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1088 1" width="1088">
                <path d="M0.5 0.5H1087.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <Container18 />
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-0.5px_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1088 1" width="1088">
                <path d="M0.5 0.5H1087.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame4 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[682px] relative shrink-0 w-full">
      <Body />
      <Body1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[808px] items-start left-[24px] top-[24px] w-[1318px]">
      <Group1 />
      <Frame3 />
    </div>
  );
}

function MenuUnificadoDesk() {
  return (
    <div className="bg-[#fffcff] drop-shadow-[0px_4px_6px_rgba(13,7,18,0.16)] h-[846px] relative rounded-bl-[24px] rounded-tl-[24px] shrink-0 w-full" data-name="MENU UNIFICADO - DESK">
      <Frame10 />
    </div>
  );
}

function Disclaimer() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[30px] content-stretch flex flex-col h-[14px] items-start left-[calc(50%+4px)]" data-name="Disclaimer">
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[10px] text-center w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
        Inteligência artificial pode cometer erros. Confira antes de levar para a sala de aula
      </p>
    </div>
  );
}

export default function Passo1ContextoAnoSerieVazio() {
  return (
    <div className="bg-[#f5f5f5] relative rounded-[16px] size-full" data-name="🖥️ Passo 1 - Contexto - Ano / Série (Vazio)">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <HeaderUrl />
        <MenuUnificadoDesk />
        <Disclaimer />
      </div>
      <div aria-hidden className="absolute border border-[#6e6576] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}
import svgPaths from "./svg-p4gomb5s2y";
import imgThumbUpRegularGif from "./f4fc9e56ce60c67ec0d2b09726294c7b3b80f62b.png";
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
type ActionEditProps = {
  className?: string;
  size?: "large";
  state?: "default";
};

function ActionEdit({ className, size = "large", state = "default" }: ActionEditProps) {
  return (
    <div className={className || "overflow-clip relative rounded-[100000px] size-[40px]"}>
      <div className="absolute left-[8px] overflow-clip size-[24px] top-[8px]" data-name="Edit Icon">
        <div className="absolute inset-[10.61%_10.61%_10%_10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="19.0528" preserveAspectRatio="none" viewBox="0 0 19.0528 19.0528" width="19.0528">
            <path d={svgPaths.p69f4600} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type ActionTrashProps = {
  className?: string;
  size?: "large";
  state?: "default";
};

function ActionTrash({ className, size = "large", state = "default" }: ActionTrashProps) {
  return (
    <div className={className || "overflow-clip relative rounded-[100000px] size-[40px]"}>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-name="Trash Can Icon">
        <div className="absolute inset-[7.5%_15%_10%_15%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="19.8" preserveAspectRatio="none" viewBox="0 0 16.8 19.8" width="16.8">
            <path d={svgPaths.pd215640} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ThumbUpRegularGif({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="thumb-up-regular-gif">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThumbUpRegularGif} />
    </div>
  );
}

function FeedbackButtonsDefaultDefault({ className }: { className?: string }) {
  return (
    <div className={className || "relative"} data-name="FeedbackButtons/default/default">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[5px] items-center relative size-full">
          <div className="bg-[#f6f0fb] content-stretch flex items-center p-[8px] relative rounded-[4px] shrink-0 size-[32px]" data-name="ThumbsUp">
            <ThumbUpRegularGif className="relative shrink-0 size-[16px]" />
          </div>
          <div className="bg-[#f6f0fb] content-stretch flex items-center p-[8px] relative rounded-[4px] shrink-0 size-[32px]" data-name="ThumbsDown">
            <ThumbUpRegularGif className="flex items-center justify-center relative shrink-0" />
          </div>
        </div>
      </div>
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

function LineAndIcone() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
            <path d={svgPaths.pf3bcd80} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] whitespace-nowrap">Criar plano de aula</p>
    </div>
  );
}

function Group() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[14px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
          <circle cx="7" cy="7" fill="#FF0098" id="Ellipse 10" r="7" />
        </svg>
      </div>
      <div className="[word-break:break-word] col-1 flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold h-[14px] justify-center ml-[4px] mt-0 relative row-1 text-[#fffcff] text-[10px] text-center uppercase w-[6.125px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.32]">1</p>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Group />
    </div>
  );
}

function LineAndIcone1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
            <path d={svgPaths.p12994800} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#8600f4] text-[16px] whitespace-nowrap">Histórico</p>
      <Group1 />
    </div>
  );
}

function TabStates() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[32px] items-center relative shrink-0" data-name="Tab - states">
      <LineAndIcone1 />
      <div className="h-0 relative shrink-0 w-full" data-name="indicator">
        <div className="absolute inset-[-1px_0]">
          <svg className="block size-full" fill="none" height="2" preserveAspectRatio="none" viewBox="0 0 122 2" width="122">
            <path d="M0 1H122" id="indicator" stroke="#8600F4" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LineAndIcone2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="line and icone">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[10%_20%_9.82%_20%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16.0359" preserveAspectRatio="none" viewBox="0 0 12 16.0359" width="12">
            <path d={svgPaths.p3759d800} fill="#494150" id="Vector" />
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
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
            <path d={svgPaths.p2f666200} fill="#494150" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] whitespace-nowrap">Perfis de aprendizagem</p>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[32px] items-center min-w-px relative" data-name="Tab">
      <div className="h-[32px] relative shrink-0" data-name="Tab - states">
        <div className="flex flex-col items-center size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-center relative size-full">
            <LineAndIcone />
          </div>
        </div>
      </div>
      <TabStates />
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
  );
}

function Frame7() {
  return (
    <div className="col-1 content-stretch flex items-start ml-0 mt-0 relative row-1 w-[1318px]">
      <Tab />
      <Navigators className="overflow-clip relative rounded-[800px] shrink-0 size-[32px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame7 />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[14px] tracking-[0.25px] whitespace-nowrap">Voltar para o histórico</p>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-[8px] items-center py-[8px] relative rounded-[8px] shrink-0" data-name="Button">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[20.01%_10%_19.99%_9.99%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.9988" preserveAspectRatio="none" viewBox="0 0 16.0016 11.9988" width="16.0016">
            <path d={svgPaths.pff89f20} fill="#4E008E" id="Vector" />
          </svg>
        </div>
      </div>
      <Label />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Label">
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[14px] tracking-[0.25px] whitespace-nowrap">Gerar novamente</p>
    </div>
  );
}

function ButtonPrimaryDefaultNoneTrueFalseFalseRegular() {
  return (
    <div className="h-full relative rounded-bl-[8px] rounded-tl-[8px] shrink-0" data-name="Button/primary/default/none/true/false/false/regular">
      <div aria-hidden className="absolute border-[#4e008e] border-b-2 border-l-2 border-solid border-t-2 inset-0 pointer-events-none rounded-bl-[8px] rounded-tl-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pr-[16px] py-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[14px] tracking-[0.25px] whitespace-nowrap">Exportar</p>
        </div>
      </div>
    </div>
  );
}

function ButtonPrimaryDefaultNoneTrueFalseFalseRegular1() {
  return (
    <div className="h-full relative rounded-br-[8px] rounded-tr-[8px] shrink-0" data-name="Button/primary/default/none/true/false/false/regular">
      <div aria-hidden className="absolute border-2 border-[#4e008e] border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[16px] pr-[24px] py-[8px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Dropdown icon">
            <div className="absolute inset-[36.26%_21.2%_31.24%_21.32%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="5.2" preserveAspectRatio="none" viewBox="0 0 9.19656 5.2" width="9.19656">
                <path d={svgPaths.pbd9db00} fill="#4E008E" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropButton() {
  return (
    <div className="content-stretch flex h-[40px] items-center relative shrink-0" data-name="DropButton">
      <ButtonPrimaryDefaultNoneTrueFalseFalseRegular />
      <ButtonPrimaryDefaultNoneTrueFalseFalseRegular1 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0 w-[1094px]">
      <FeedbackButtonsDefaultDefault className="relative shrink-0" />
      <div className="h-[40px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center py-[8px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
              <div className="absolute inset-[10%_9.97%_10%_10%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16.0063 16" width="16.0063">
                  <path d={svgPaths.p3993b400} fill="#4E008E" id="Vector" />
                </svg>
              </div>
            </div>
            <Label1 />
          </div>
        </div>
      </div>
      <DropButton />
      <div className="bg-[#4e008e] h-[40px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[24px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
              <div className="absolute inset-[10%_20%_9.82%_20%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="16.0359" preserveAspectRatio="none" viewBox="0 0 12 16.0359" width="12">
                  <path d={svgPaths.p3759d800} fill="#FFFCFF" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#fffcff] text-[14px] tracking-[0.25px] whitespace-nowrap">Salvar</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Button />
      <Frame18 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#0d0712] text-[24px] whitespace-nowrap">Introdução à Fotossíntese</p>
      <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
      <ActionTrash className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#f6f0fb] h-[28px] relative rounded-[8px] shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              1º Ano - Ensino Fundamental
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f6f0fb] h-[28px] relative rounded-[8px] shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              Ciências
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f4e8fe] h-[28px] relative rounded-[8px] shrink-0 w-[102px]" data-name="Tag">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              EM13LGG100
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f4e8fe] h-[28px] relative rounded-[8px] shrink-0 w-[102px]" data-name="Tag">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              EM13LGG101
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f4e8fe] h-[28px] relative rounded-[8px] shrink-0 w-[102px]" data-name="Tag">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              EM13LGG102
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <Frame10 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-w-px relative">
      <Frame19 />
      <Frame9 />
    </div>
  );
}

function Frame4() {
  return <div className="flex-[1_0_0] h-[77px] min-w-px relative" />;
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame8 />
      <Frame4 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full">
      <Frame23 />
      <Frame3 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Frame13 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0">
      <p className="font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.52] relative shrink-0 text-[#0d0712] text-[14px] w-[678px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        Adaptações no plano de aula
      </p>
      <p className="font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.36] overflow-hidden relative shrink-0 text-[#494150] text-[10px] text-ellipsis w-[678px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Selecione os perfis de aprendizagem para visualizar as adaptações, edite e exporte conforme precisar
      </p>
    </div>
  );
}

function LabelContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px pb-[4px] pt-[2px] relative" data-name="Label Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#4e008e] text-[14px] text-ellipsis w-[348px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52] overflow-hidden text-ellipsis">Pedro Antônio</p>
      </div>
    </div>
  );
}

function ChipsSuggestion() {
  return (
    <div className="bg-[#f4e8fe] content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[16px] relative rounded-[100000px] shrink-0 w-[155px]" data-name="Chips - Suggestion">
      <div aria-hidden className="absolute border border-[#cb93fa] border-solid inset-0 pointer-events-none rounded-[100000px]" />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon">
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="12.8" preserveAspectRatio="none" viewBox="0 0 12.8 12.8" width="12.8">
            <path d={svgPaths.p27b56500} fill="#4E008E" id="Vector" />
          </svg>
        </div>
      </div>
      <LabelContainer />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <ChipsSuggestion />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative">
      <Frame6 />
      <Frame12 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame15 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_5%_10%_0]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 19 15" width="19">
            <path d={svgPaths.pd29b840} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Tema/Conteúdo da aula</p>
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
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#494150] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
            <p className="leading-[1.52] mb-0">Compreensão da etapa química da fotossíntese, conhecida como Ciclo de Calvin ou fase escura, detalhando a fixação</p>
            <p className="leading-[1.52]">do carbono e a produção de glicose.</p>
          </div>
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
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
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container />
      <Container2 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
            <path d={svgPaths.p34b90080} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Duração estimada</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container4 />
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

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
            <p className="leading-[1.52]">2 aulas (100 minutos no total)</p>
          </div>
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container3 />
      <Container5 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8600f4] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Conteúdo programático</p>
      </div>
      <div className="bg-[#f6f0fb] h-[28px] relative rounded-[8px] shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              Adaptado
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[10%_3.64%_5%_10.02%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="17" preserveAspectRatio="none" viewBox="0 0 17.268 17" width="17.268">
            <path d={svgPaths.p365ba580} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <Frame16 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container7 />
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

function Frame21() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[1.52] not-italic relative shrink-0 text-[14px] w-full">
      <p className="font-['Plus_Jakarta_Sans:semibold',sans-serif] relative shrink-0 text-[#ab4ef7] w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
        Pedro Antônio
      </p>
      <p className="font-['Plus_Jakarta_Sans:regular',sans-serif] h-[21px] overflow-hidden relative shrink-0 text-[#494150] text-ellipsis w-full whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Texto adaptado para facilitar a compreensão do aluno.
      </p>
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Header">
      <Frame21 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[781px]">
      <Header2 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Header">
      <Frame24 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px relative" data-name="Header">
      <Header1 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-w-px py-[12px] relative" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="19.2" preserveAspectRatio="none" viewBox="0 0 19.2 19.2" width="19.2">
            <path d={svgPaths.p1a7a000} fill="#AB4EF7" id="Vector" />
          </svg>
        </div>
      </div>
      <Header />
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#f6f0fb] content-stretch flex gap-[16px] items-center relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center self-stretch">
        <div className="bg-[#ab4ef7] h-full relative shrink-0 w-[4px]" data-name="Divider" />
      </div>
      <Content />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start justify-center min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0d0712] text-[14px] w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
        <ul className="list-disc">
          <li className="mb-0 ms-[21px]">
            <span className="leading-[1.52]">Revisão da fase luminosa (produção de ATP e NADPH)</span>
          </li>
          <li className="mb-0 ms-[21px]">
            <span className="leading-[1.52]">Localização do Ciclo de Calvin (estroma do cloroplasto)</span>
          </li>
          <li className="mb-0 ms-[21px]">
            <span className="leading-[1.52]">Fases do ciclo: Fixação, Redução e Regeneração da RuBP</span>
          </li>
          <li className="mb-0 ms-[21px]">
            <span className="leading-[1.52]">O papel da enzima Rubisco</span>
          </li>
          <li className="ms-[21px]">
            <span className="leading-[1.52]">Equação geral da produção de glicose</span>
          </li>
        </ul>
      </div>
      <Container9 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <Frame20 />
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container6 />
      <Container8 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8600f4] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Metodologia</p>
      </div>
      <div className="bg-[#f6f0fb] h-[28px] relative rounded-[8px] shrink-0" data-name="Tag">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#494150] text-[12px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
              Adaptado
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_5%_14.98%_5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="14.0031" preserveAspectRatio="none" viewBox="0 0 18 14.0031" width="18">
            <path d={svgPaths.p3de22600} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <Frame17 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container11 />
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

function Frame22() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[1.52] not-italic relative shrink-0 text-[14px] w-full">
      <p className="font-['Plus_Jakarta_Sans:semibold',sans-serif] min-w-full relative shrink-0 text-[#ab4ef7] w-[min-content]" style={{ fontFeatureSettings: '"liga" 0' }}>
        Pedro Antônio
      </p>
      <p className="font-['Plus_Jakarta_Sans:regular',sans-serif] h-[42px] overflow-hidden relative shrink-0 text-[#494150] text-ellipsis w-[1143px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        Uso de atividades práticas e interativas, que mantenham os alunos engajados. É importante dividir o conteúdo em partes menores e utilizar recursos visuais, como gráficos e vídeos, para facilitar a compreensão. Além disso, promover pausas regulares pode ajudar a manter a atenção e a concentração dos alunos.
      </p>
    </div>
  );
}

function Header5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Header">
      <Frame22 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[781px]">
      <Header5 />
    </div>
  );
}

function Header4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Header">
      <Frame25 />
    </div>
  );
}

function Header3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px relative" data-name="Header">
      <Header4 />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[94px] items-start min-w-px py-[12px] relative" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
        <div className="absolute inset-[10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="19.2" preserveAspectRatio="none" viewBox="0 0 19.2 19.2" width="19.2">
            <path d={svgPaths.p1a7a000} fill="#AB4EF7" id="Vector" />
          </svg>
        </div>
      </div>
      <Header3 />
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[#f6f0fb] content-stretch flex gap-[16px] items-center relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center self-stretch">
        <div className="bg-[#ab4ef7] h-full relative shrink-0 w-[4px]" data-name="Divider" />
      </div>
      <Content1 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start justify-center min-w-px relative">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0d0712] text-[14px] w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52] mb-0">Aula baseada em metodologias ativas, iniciando com uma **Exposição Dialogada** utilizando recursos visuais</p>
        <p className="leading-[1.52] mb-0">(diagramas do cloroplasto), seguida de **Aprendizagem Baseada em Projetos (PBL) em microescala**, onde os Estudantes</p>
        <p className="leading-[1.52]">construirão modelos moleculares.</p>
      </div>
      <Container13 />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <Frame26 />
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container10 />
      <Container12 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_14.92%_15%_15.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.9994" preserveAspectRatio="none" viewBox="0 0 13.9994 13.9994" width="13.9994">
            <path d={svgPaths.p2f922a30} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Aulas e sequências didáticas</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container15 />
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

function Container16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
            <ol className="list-decimal" start="1">
              <li className="mb-0 ms-[21px]">
                <span className="leading-[1.52]">Retomada (15 min): Perguntas rápidas sobre a aula anterior</span>
              </li>
              <li className="mb-0 ms-[21px]">
                <span className="leading-[1.52]">Exposição (25 min): Apresentação do Ciclo de Calvin passo a passo na lousa digital</span>
              </li>
              <li className="mb-0 ms-[21px] whitespace-pre-wrap">
                <span className="leading-[1.52]">{`Prática Gamificada (40 min):  Atividade "Fábrica de Glicose"`}</span>
              </li>
              <li className="ms-[21px]">
                <span className="leading-[1.52]">Sistematização (20 min): Construção de um mapa mental coletivo.</span>
              </li>
            </ol>
          </div>
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container14 />
      <Container16 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[15%_10%_9.18%_10%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.1648" preserveAspectRatio="none" viewBox="0 0 16 15.1648" width="16">
            <path d={svgPaths.p10f00a00} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Avaliações</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container18 />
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

function Container19() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <div className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[0] min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
            <p className="leading-[1.52] mb-0">Avaliação formativa durante a prática gamificada (observação da colaboração e compreensão do fluxo molecular) e</p>
            <p className="leading-[1.52]">um **Ticket de Saída** escrito.</p>
          </div>
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container17 />
      <Container19 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[24px] items-center min-w-px relative" data-name="Container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
        <div className="absolute inset-[10%_15%_12.5%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.5" preserveAspectRatio="none" viewBox="0 0 14.5 15.5" width="14.5">
            <path d={svgPaths.p3714580} fill="#8600F4" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Plus_Jakarta_Sans:semibold',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#8600f4] text-[16px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        <p className="leading-[1.52]">Recursos</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[16px] relative size-full">
          <Container21 />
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

function Container22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[16px] pt-[8px] px-[16px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#0d0712] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
            <li className="mb-0 ms-[21px]">
              <span className="leading-[1.52]">Lousa digital ou Projetor multimídia</span>
            </li>
            <li className="mb-0 ms-[21px]">
              <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[1.52]">Kits de montagem molecular</span>
            </li>
            <li className="ms-[21px]">
              <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[1.52]">Fichas impressas com as etapas</span>
            </li>
          </ul>
          <ActionEdit className="overflow-clip relative rounded-[100000px] shrink-0 size-[40px]" />
        </div>
      </div>
    </div>
  );
}

function Accordion6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Accordion">
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Container20 />
      <Container22 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 1303 1" width="1303">
            <path d="M0.5 0.5H1302.5" id="Vector 1" stroke="#BAB0C3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="flex-[1_0_0] min-w-px relative self-stretch" data-name="Body">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-end px-[8px] py-[24px] relative size-full">
          <Frame14 />
          <Frame11 />
          <Accordion />
          <Accordion1 />
          <Accordion2 />
          <Accordion3 />
          <Accordion4 />
          <Accordion5 />
          <Accordion6 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Body />
    </div>
  );
}

function Disclaimer() {
  return (
    <div className="h-[14px] relative shrink-0 w-[1318px]" data-name="Disclaimer">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.36] left-[659px] not-italic text-[#494150] text-[10px] text-center top-0 w-[1318px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        Inteligência artificial pode cometer erros. Confira antes de levar para a sala de aula
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px relative w-full">
      <Group2 />
      <Frame2 />
      <Disclaimer />
    </div>
  );
}

function MenuUnificadoDesk() {
  return (
    <div className="absolute bg-[#fffcff] bottom-[-1px] content-stretch drop-shadow-[0px_4px_6px_rgba(13,7,18,0.16)] flex flex-col items-center justify-center p-[24px] right-[-1px] rounded-bl-[24px] rounded-tl-[24px] top-[85px] w-[1366px]" data-name="MENU UNIFICADO - DESK">
      <Frame5 />
    </div>
  );
}

function TabTitle() {
  return <div className="absolute contents left-[85.32px] top-[16.88px]" data-name="tab-title" />;
}

function Tab1() {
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

function Tab2() {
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
      <Tab1 />
      <Tab2 />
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
    <div className="absolute h-[14.625px] left-[17.44px] top-[60.19px] w-[87.188px]" data-name="actions">
      <svg className="absolute block inset-0 size-full" fill="none" height="14.625" preserveAspectRatio="none" viewBox="0 0 87.1875 14.625" width="87.1875">
        <g id="actions">
          <path clipRule="evenodd" d={svgPaths.p2c1cc800} fill="#F1F3F4" fillRule="evenodd" id="back-arrow-icon" />
          <path clipRule="evenodd" d={svgPaths.p3d4edf00} fill="#86888A" fillRule="evenodd" id="forward-arrow-icon" />
          <path d={svgPaths.p3801f00} fill="#F1F3F4" id="refresh-icon" />
        </g>
      </svg>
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
        <g id="Frame 238243">
          <rect fill="#FF7500" height="16" id="Rectangle 6474" rx="2" width="16" />
          <path d={svgPaths.p356a4e00} fill="white" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function HeaderUrl() {
  return (
    <div className="-translate-x-1/2 absolute h-[86px] left-1/2 top-[-1px] w-[1366px]" data-name="HEADER URL">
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

export default function PlanoGeradoPerfilSelecionado() {
  return (
    <div className="bg-[#f5f5f5] border border-[#6e6576] border-solid overflow-clip relative rounded-[16px] size-full" data-name="🖥️ Plano gerado | Perfil selecionado (1/4)">
      <MenuUnificadoDesk />
      <HeaderUrl />
    </div>
  );
}
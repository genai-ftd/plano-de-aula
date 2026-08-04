import svgPaths from "./svg-8r6drmuxgy";
type SearchProps = {
  className?: string;
  buscaAutomatica?: "true";
  grayBackground?: "false";
  mic?: boolean;
  size?: "regular";
  state?: "default";
};

function Search({ className, buscaAutomatica = "true", grayBackground = "false", mic = true, size = "regular", state = "default" }: SearchProps) {
  return (
    <div className={className || "bg-[#fffcff] h-[48px] min-w-[200px] relative rounded-[100000px] w-[338px]"}>
      <div aria-hidden className="absolute border border-[#bab0c3] border-solid inset-0 pointer-events-none rounded-[100000px]" />
      <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between min-w-[inherit] px-[16px] relative size-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-w-px relative" data-name="Content">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Search Icon">
              <div className="absolute inset-[10%_9.99%_10.01%_10%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="15.9973" preserveAspectRatio="none" viewBox="0 0 16.0016 15.9973" width="16.0016">
                  <path d={svgPaths.p11d4ae40} fill="#AB4EF7" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] min-w-px not-italic relative text-[#494150] text-[14px]" style={{ fontFeatureSettings: '"liga" 0' }}>
              Buscar
            </p>
          </div>
          {mic && (
            <div className="relative rounded-[100000px] shrink-0 size-[24px]" data-name="Microphone Icon">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center p-[4px] relative size-full">
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Microphone Icon">
                    <div className="absolute inset-[10%_20%]" data-name="Vector">
                      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 12 16" width="12">
                        <path d={svgPaths.p25341680} fill="#494150" id="Vector" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="field">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[16px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Plus_Jakarta_Sans:regular',sans-serif] h-[24px] leading-[1.52] min-w-px not-italic overflow-hidden relative text-[#0d0712] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
            Pedro Antônio
          </p>
        </div>
      </div>
    </div>
  );
}

function IconsAndText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px relative" data-name="icons and text">
      <Field />
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[16px] relative size-full">
          <IconsAndText />
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Close Icon">
            <div className="absolute inset-[14.58%_14.58%_14.57%_14.57%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" height="14.1691" preserveAspectRatio="none" viewBox="0 0 14.1693 14.1691" width="14.1693">
                <path d={svgPaths.p27701400} fill="#494150" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#fffcff] content-stretch flex flex-col h-[48px] items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden className="absolute border border-[#887e91] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Content />
    </div>
  );
}

function Frame72() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full">
      <p className="font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.52] relative shrink-0 text-[#0d0712] text-[14px] w-[678px]" style={{ fontFeatureSettings: '"liga" 0' }}>
        Características do perfil*
      </p>
      <p className="font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.36] overflow-hidden relative shrink-0 text-[#494150] text-[10px] text-ellipsis w-[678px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
        Escolha até 4 características por perfil (4/4)
      </p>
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_67)" id="Checkbox">
          <g clipPath="url(#clip1_0_67)" id="Checkbox_2">
            <path d={svgPaths.p1d1d6d00} fill="#32A124" id="Checkbox background" />
            <path clipRule="evenodd" d={svgPaths.p34cc800} fill="#FFFCFF" fillRule="evenodd" id="Union" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
          <clipPath id="clip1_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Checkbox2() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <Checkbox3 />
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-black">Necessita de apoio para manter a atenção</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Checkbox6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_67)" id="Checkbox">
          <g clipPath="url(#clip1_0_67)" id="Checkbox_2">
            <path d={svgPaths.p1d1d6d00} fill="#32A124" id="Checkbox background" />
            <path clipRule="evenodd" d={svgPaths.p34cc800} fill="#FFFCFF" fillRule="evenodd" id="Union" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
          <clipPath id="clip1_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Checkbox5() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <Checkbox6 />
    </div>
  );
}

function Checkbox4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox4 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-black">Necessita de apoio para iniciar e concluir atividades</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame />
      <Frame2 />
    </div>
  );
}

function Checkbox9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_67)" id="Checkbox">
          <g clipPath="url(#clip1_0_67)" id="Checkbox_2">
            <path d={svgPaths.p1d1d6d00} fill="#32A124" id="Checkbox background" />
            <path clipRule="evenodd" d={svgPaths.p34cc800} fill="#FFFCFF" fillRule="evenodd" id="Union" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
          <clipPath id="clip1_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Checkbox8() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <Checkbox9 />
    </div>
  );
}

function Checkbox7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox8 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox7 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-black">Necessita de apoio diante de mudanças e situações novas</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Checkbox12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Checkbox">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_67)" id="Checkbox">
          <g clipPath="url(#clip1_0_67)" id="Checkbox_2">
            <path d={svgPaths.p1d1d6d00} fill="#32A124" id="Checkbox background" />
            <path clipRule="evenodd" d={svgPaths.p34cc800} fill="#FFFCFF" fillRule="evenodd" id="Union" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
          <clipPath id="clip1_0_67">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Checkbox11() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <Checkbox12 />
    </div>
  );
}

function Checkbox10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox11 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox10 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-black">Necessita de rotina, previsibilidade e combinados claros</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame4 />
      <Frame6 />
    </div>
  );
}

function Checkbox14() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox14 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox13 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de pausas e oportunidades de movimento</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Checkbox16() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox16 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox15 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de ambientes com menos estímulos</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[16px] relative size-full">
          <Frame11 />
        </div>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame8 />
      <Frame10 />
    </div>
  );
}

function Checkbox18() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox18 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox17 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio na regulação emocional</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame13 />
        </div>
      </div>
    </div>
  );
}

function Checkbox20() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox19() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox20 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox19 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de tempo ampliado para realizar atividades</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame12 />
      <Frame14 />
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}

function CategoryAtencao() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-atencao">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Atenção e autorregulação</p>
      <Cards />
    </div>
  );
}

function Checkbox22() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox21() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox22 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox21 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio para organizar informações, materiais e tarefas</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame17 />
        </div>
      </div>
    </div>
  );
}

function Checkbox24() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox23() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox24 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox23 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio no planejamento e gerenciamento do tempo</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame19 />
        </div>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame16 />
      <Frame18 />
    </div>
  );
}

function Checkbox26() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox25() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox26 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox25 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de atividades organizadas em etapas</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame21 />
        </div>
      </div>
    </div>
  );
}

function Checkbox28() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox27() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox28 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox27 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de organização visual clara</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="bg-white flex-[1_0_0] h-full max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
        <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
          <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
            <Frame23 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame20 />
      <Frame22 />
    </div>
  );
}

function Checkbox30() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox29() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox30 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox29 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de apoio na organização dos estudos e revisões</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[72px] items-start justify-center min-h-[72px] px-[16px] py-[8px] relative rounded-[10px] shrink-0 w-[304px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Frame25 />
    </div>
  );
}

function Row6() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame24 />
    </div>
  );
}

function Cards1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row4 />
      <Row5 />
      <Row6 />
    </div>
  );
}

function CategoryOrganizacao() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-organizacao">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Organização e Autonomia</p>
      <Cards1 />
    </div>
  );
}

function Checkbox32() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox31() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox32 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox31 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de linguagem clara e objetiva</p>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame27 />
        </div>
      </div>
    </div>
  );
}

function Checkbox34() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox33() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox34 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox33 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio na leitura e interpretação de enunciados</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame29 />
        </div>
      </div>
    </div>
  );
}

function Row7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame26 />
      <Frame28 />
    </div>
  );
}

function Checkbox36() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox35() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox36 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox35 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se da segmentação de textos longos</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="bg-white flex-[1_0_0] h-[72px] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame31 />
        </div>
      </div>
    </div>
  );
}

function Checkbox38() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox37() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox38 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox37 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Compreende melhor conteúdos contextualizados e exemplos práticos</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame33 />
        </div>
      </div>
    </div>
  );
}

function Row8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame30 />
      <Frame32 />
    </div>
  );
}

function Checkbox40() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox39() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox40 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox39 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de mediação na compreensão de conceitos abstratos</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame35 />
        </div>
      </div>
    </div>
  );
}

function Checkbox42() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox41() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox42 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox41 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio em leitura inferencial e análise crítica</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame37 />
        </div>
      </div>
    </div>
  );
}

function Row9() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame34 />
      <Frame36 />
    </div>
  );
}

function Cards2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[304px] items-start relative shrink-0 w-full" data-name="cards">
      <Row7 />
      <Row8 />
      <Row9 />
    </div>
  );
}

function CategoryLinguagem() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-linguagem">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Linguagem e Compreensão</p>
      <Cards2 />
    </div>
  );
}

function Checkbox44() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox43() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox44 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox43 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio para organizar a escrita e a produção textual</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame39 />
        </div>
      </div>
    </div>
  );
}

function Checkbox46() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox45() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox46 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox45 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de modelos e exemplos estruturados</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame41 />
        </div>
      </div>
    </div>
  );
}

function Row10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame38 />
      <Frame40 />
    </div>
  );
}

function Checkbox48() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox47() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox48 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox47 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de flexibilização na produção escrita</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame43 />
        </div>
      </div>
    </div>
  );
}

function Checkbox50() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox49() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox50 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox49 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio na produção de textos argumentativos</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame45 />
        </div>
      </div>
    </div>
  );
}

function Row11() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame42 />
      <Frame44 />
    </div>
  );
}

function Cards3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row10 />
      <Row11 />
    </div>
  );
}

function CategoryProducao() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-producao">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Produção Escrita</p>
      <Cards3 />
    </div>
  );
}

function Checkbox52() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox51() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox52 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox51 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio na resolução de cálculos e problemas matemáticos</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame47 />
        </div>
      </div>
    </div>
  );
}

function Checkbox54() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox53() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox54 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox53 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio na interpretação de linguagem simbólica e gráfica</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame49 />
        </div>
      </div>
    </div>
  );
}

function Row12() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame46 />
      <Frame48 />
    </div>
  );
}

function Checkbox56() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox55() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox56 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox55 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Possibilidade de uso de recursos de apoio (calculadora, tabuada, fórmulas e similares)</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center min-h-[72px] px-[16px] py-[8px] relative rounded-[10px] shrink-0 w-[302px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Frame51 />
    </div>
  );
}

function Row13() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame50 />
    </div>
  );
}

function Cards4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row12 />
      <Row13 />
    </div>
  );
}

function CategoryMatematica() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-matematica">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Matemática e Raciocínio Lógico</p>
      <Cards4 />
    </div>
  );
}

function Checkbox58() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox57() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox58 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox57 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio em atividades colaborativas</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame53 />
        </div>
      </div>
    </div>
  );
}

function Checkbox60() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox59() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox60 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox59 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Necessita de apoio em situações de espera e turnos de fala</p>
    </div>
  );
}

function Frame54() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame55 />
        </div>
      </div>
    </div>
  );
}

function Row14() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame52 />
      <Frame54 />
    </div>
  );
}

function Checkbox62() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox61() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox62 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox61 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Engaja-se melhor em temas de seu interesse</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame57 />
        </div>
      </div>
    </div>
  );
}

function Checkbox64() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox63() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox64 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox63 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de devolutivas frequentes</p>
    </div>
  );
}

function Frame58() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame59 />
        </div>
      </div>
    </div>
  );
}

function Row15() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame56 />
      <Frame58 />
    </div>
  );
}

function Cards5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row14 />
      <Row15 />
    </div>
  );
}

function CategoryInteracao() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-interacao">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Interação Social e Participação</p>
      <Cards5 />
    </div>
  );
}

function Checkbox66() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox65() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox66 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox65 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de flexibilização na forma de resposta</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame61 />
        </div>
      </div>
    </div>
  );
}

function Checkbox68() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox67() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox68 />
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox67 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de flexibilização na apresentação de trabalhos</p>
    </div>
  );
}

function Frame62() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame63 />
        </div>
      </div>
    </div>
  );
}

function Row16() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame60 />
      <Frame62 />
    </div>
  );
}

function Checkbox70() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox69() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox70 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox69 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Beneficia-se de atividades e avaliações com menor carga visual</p>
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame65 />
        </div>
      </div>
    </div>
  );
}

function Checkbox72() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox71() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox72 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox71 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Uso de fonte adaptada para dislexia</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame67 />
        </div>
      </div>
    </div>
  );
}

function Row17() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame64 />
      <Frame66 />
    </div>
  );
}

function Checkbox74() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox73() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox74 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox73 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Enunciados sem ambiguidades, metáforas ou linguagem figurada</p>
    </div>
  );
}

function Frame68() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px]" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame69 />
        </div>
      </div>
    </div>
  );
}

function Checkbox76() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip p-[0.667px] relative shrink-0 size-[16px]" data-name="Checkbox">
      <div className="relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox background">
        <div aria-hidden className="absolute border-[#e1e1e1] border-[1.33px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function Checkbox75() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Checkbox">
      <Checkbox76 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-name="Frame">
      <Checkbox75 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[#bab0c3] text-[12px]">Redução do número de alternativas</p>
    </div>
  );
}

function Frame70() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[356px] min-h-[72px] min-w-px relative rounded-[10px] self-stretch" data-name="Frame">
      <div aria-hidden className="absolute border border-[#f2f4f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col justify-center max-w-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Frame71 />
        </div>
      </div>
    </div>
  );
}

function Row18() {
  return (
    <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="row">
      <Frame68 />
      <Frame70 />
    </div>
  );
}

function Cards6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="cards">
      <Row16 />
      <Row17 />
      <Row18 />
    </div>
  );
}

function CategoryAvaliacoes() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="category-avaliacoes">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1421] text-[14px] whitespace-nowrap">Avaliações e Adaptações</p>
      <Cards6 />
    </div>
  );
}

function CaracteristicasDePerfilSelecionado() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-full items-start relative rounded-[8px] shrink-0 w-[613px]" data-name="Características de perfil (Selecionado)">
      <CategoryAtencao />
      <CategoryOrganizacao />
      <CategoryLinguagem />
      <CategoryProducao />
      <CategoryMatematica />
      <CategoryInteracao />
      <CategoryAvaliacoes />
    </div>
  );
}

function Scroll() {
  return <div className="bg-[#d3cadb] h-full relative rounded-[100000px] shrink-0 w-[4px]" data-name="Scroll" />;
}

function Checkbox() {
  return (
    <div className="bg-[#f6f0fb] h-[305px] relative rounded-[8px] shrink-0 w-full" data-name="Checkbox">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center pt-[8px] px-[8px] relative size-full">
          <CaracteristicasDePerfilSelecionado />
          <div className="h-full relative shrink-0" data-name="Action - Scroll">
            <div className="flex flex-row items-center justify-end size-full">
              <div className="content-stretch flex items-center justify-end pb-[8px] pt-[4px] px-[4px] relative size-full">
                <Scroll />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Conteudo() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-center pb-[4px] pt-[40px] relative shrink-0 w-full" data-name="Conteúdo">
      <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[20px] w-full">Criar perfil de aprendizagem</p>
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:regular',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#494150] text-[16px] w-full" style={{ fontFeatureSettings: '"liga" 0' }}>
        Nomeie o perfil e marque as características que melhor representam esse aluno ou grupo
      </p>
      <div className="relative shrink-0 w-full" data-name="Input">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full">
          <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:semibold',sans-serif] leading-[1.52] not-italic relative shrink-0 text-[#0d0712] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: '"liga" 0' }}>
            Nome do perfil*
          </p>
          <Input />
        </div>
      </div>
      <Frame72 />
      <Search className="bg-[#fffcff] h-[48px] relative rounded-[100000px] shrink-0 w-full" mic={false} />
      <Checkbox />
    </div>
  );
}

function Descricao() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Descrição">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[24px] relative size-full">
          <Conteudo />
        </div>
      </div>
    </div>
  );
}

function Titulo() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Título">
      <Descricao />
      <div className="absolute left-[664px] overflow-clip rounded-[800px] size-[32px] top-0" data-name="Action - Close">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[20px] top-1/2" data-name="xmark-regular">
          <div className="absolute inset-[14.58%_14.58%_14.57%_14.57%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" height="14.1691" preserveAspectRatio="none" viewBox="0 0 14.1693 14.1691" width="14.1693">
              <path d={svgPaths.p27701400} fill="#494150" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Container">
      <div className="h-[48px] relative rounded-[8px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border-2 border-[#4e008e] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#4e008e] text-[14px] tracking-[0.25px] whitespace-nowrap">Cancelar</p>
          </div>
        </div>
      </div>
      <div className="bg-[#4e008e] h-[48px] relative rounded-[8px] shrink-0" data-name="Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:semibold',sans-serif] leading-[1.36] not-italic relative shrink-0 text-[#fffcff] text-[14px] tracking-[0.25px] whitespace-nowrap">Criar perfil</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Passo3AdaptacoesCriarPerfilDeAprendizagemPreenchido() {
  return (
    <div className="bg-[#fffcff] content-stretch drop-shadow-[0px_4px_6px_rgba(13,7,18,0.16)] flex flex-col gap-[16px] items-center p-[8px] relative rounded-[24px] size-full" data-name="🖥️ Passo 3 - Adaptações - Criar perfil de aprendizagem (Preenchido)">
      <Titulo />
      <div className="relative shrink-0 w-full" data-name="Modal - footer">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex items-center justify-end p-[16px] relative size-full">
            <Container />
          </div>
        </div>
      </div>
    </div>
  );
}
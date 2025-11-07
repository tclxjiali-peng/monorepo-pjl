import { defineComponent, createElementBlock, openBlock, renderSlot } from "vue";
import { hello } from "@monorepo-pjl/shared";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "button",
  props: {
    text: { default: "World" }
  },
  setup(__props) {
    const props = __props;
    function clickHandler() {
      hello(props.text);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: "openx-button text-blue-500 ml-2px cursor-pointer",
        onClick: clickHandler
      }, [
        renderSlot(_ctx.$slots, "default")
      ]);
    };
  }
});
export {
  _sfc_main as Button
};

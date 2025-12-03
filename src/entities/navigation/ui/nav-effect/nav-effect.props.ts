export interface NavEffectStyleProps {
  link: string;
  state: {
    newX: number;
    style: {
      borderRadius: string;
      width: string;
      height: string;
      left: string;
    }
  }
}
export interface NavEffectProps extends NavEffectStyleProps {
  onRouterPush: (path: string) => void
}
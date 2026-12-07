import {Composition, Still} from "remotion";
import {FamilyVlogDemo} from "./FamilyVlog";
import {FamilyVlogCover} from "./FamilyCover";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="FamilyVlogDemo"
        component={FamilyVlogDemo}
        durationInFrames={1791}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="FamilyVlogCover"
        component={FamilyVlogCover}
        width={1080}
        height={1440}
      />
    </>
  );
};

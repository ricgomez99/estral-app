import { RefObject, useCallback, useMemo } from "react";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
} from "@gorhom/bottom-sheet";

interface IModalProps {
  children: React.ReactNode;
  ref?: RefObject<BottomSheetModal | null>;
  onClose: () => void | undefined;
}

export default function Dialog({ children, ref }: IModalProps) {
  const snapPoints = useMemo(() => ["25%", "50%", "75%"], []);
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        appearsOnIndex={2}
        disappearsOnIndex={0}
        {...props}
      />
    ),
    [],
  );
  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      backdropComponent={renderBackdrop}>
      {children}
    </BottomSheetModal>
  );
}

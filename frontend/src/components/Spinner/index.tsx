import * as React from "react";
import type { SpinnerProps } from "@fluentui/react-components";
import {
  makeStyles,
  Spinner,
} from "@fluentui/react-components";

const useStyles = makeStyles({
  container: {
    "> div": { marginTop: "10%" },
  },
});

export const DefaultSpinner = (props: Partial<SpinnerProps>) => {
  const styles = useStyles();
  return (
    <div className={styles.container}>
      <Spinner {...props} />
    </div>
  );
};

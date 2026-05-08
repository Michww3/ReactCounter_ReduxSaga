import { all } from "redux-saga/effects";
import { activitySaga } from "./activitySaga/saga";

export default function* rootSaga() {
  yield all([
    activitySaga()
  ]);
}
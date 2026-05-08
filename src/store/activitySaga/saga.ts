import { call, put, takeLatest } from "redux-saga/effects";
import axios from "axios";

import {
  fetchTasks,
  fetchTasksSuccess,
  fetchTasksFailure
} from "./slice";

import { Post } from "./types";

function* fetchTasksWorker() {
  try {
    const response: { data: any } = yield call(
      axios.get,
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    const data = Array.isArray(response.data)
      ? response.data
      : [response.data];

    yield put(fetchTasksSuccess(data));

  } catch (error) {
    yield put(fetchTasksFailure("Ошибка загрузки"));
  }
}

export function* activitySaga() {
  yield takeLatest(fetchTasks.type, fetchTasksWorker);
}
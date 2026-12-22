// APIClient
//
// A compilation of modular functions to interact with all
// the backend API endpoints.

import { getToken } from './session';
import {
  GET_BOARDS_URL, POST_BOARD_URL, DELETE_BOARD_URL,
  LINKS_URL, USER_URL
} from './constants';
import type { ApiResponse, Board, BoardWithId, UserCredentials } from './types';

/////////
// BOARDS
/////////

const getUserBoards = () => {
  const url = GET_BOARDS_URL();
  const client = getClient('GET');
  return apiCall<BoardWithId[]>(url, client);
};

const newBoard = (boardTitle: string) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('title', boardTitle);

  const url = POST_BOARD_URL();
  const client = getClient('POST', headers, body);
  return apiCall<BoardWithId>(url, client);
};

const deleteBoard = (boardId: string) => {
  const url = DELETE_BOARD_URL(boardId);
  const client = getClient('DELETE');
  return apiCallNoContent(url, client);
};

////////
// LINKS
////////

const getLinks = (boardId: string) => {
  const url = LINKS_URL(boardId);
  const client = getClient('GET', null, null, false);
  return apiCall<Board>(url, client);
};

const insertLink = (boardId: string, linkUrl: string) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('url', linkUrl);

  const url = LINKS_URL(boardId);
  const client = getClient('PUT', headers, body);
  return apiCall<Board>(url, client);
};

const removeLink = (boardId: string, linkUrl: string) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('url', linkUrl);

  const url = LINKS_URL(boardId);
  const client = getClient('DELETE', headers, body);
  return apiCall<Board>(url, client);
};

////////
// USERS
////////

const getUser = () => {
  const client = getClient('GET');
  return apiCall<{ userCredentials: UserCredentials }>(USER_URL, client);
};

const createUser = (firstName: string, lastName: string) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('firstName', firstName);
  body.append('lastName', lastName);

  const client = getClient('POST', headers, body);
  return apiCall<{ email: string }>(USER_URL, client);
};

//////////
// HELPERS
//////////

const apiCall = async <T>(url: string, options: Promise<RequestInit>): Promise<ApiResponse<T>> => {
  const res = await fetch(url, await options);
  return { ok: res.ok, status: res.status, data: await res.json() };
};

const apiCallNoContent = async (url: string, options: Promise<RequestInit>) => {
  const res = await fetch(url, await options);
  return { ok: res.ok, status: res.status };
};

const getClient = async (
  method: string, header?: Headers | null, body?: URLSearchParams | null, needToken = true
): Promise<RequestInit> => {
  const defaultHeaders = new Headers();
  defaultHeaders.append('Accept', 'application/json');
  defaultHeaders.append('Content-Type', 'application/json');

  const headers = header || defaultHeaders;
  if (needToken) {
    const token = await getToken();
    if (token) headers.append('Authorization', `Bearer ${token}`);
  }

  return {
    method,
    headers,
    body: body || null
  };
};

const apiClient = {
  getUserBoards,
  newBoard,
  deleteBoard,
  getLinks,
  insertLink,
  removeLink,
  getUser,
  createUser
};
export default apiClient;

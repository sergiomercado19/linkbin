// APIClient
//
// A compilation of modular functions to interact with all
// the backend API endpoints.

import { getToken } from './session';
import {
  GET_BOARDS_URL, POST_BOARD_URL, DELETE_BOARD_URL,
  LINKS_URL, USER_URL
} from './constants';

/////////
// BOARDS
/////////

const getUserBoards = () => {
  const url = GET_BOARDS_URL();
  const client = getClient('GET');
  return apiCall(url, client);
};

const newBoard = (boardTitle) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('title', boardTitle);

  const url = POST_BOARD_URL();
  const client = getClient('POST', headers, body);
  return apiCall(url, client);
};

const deleteBoard = (boardId) => {
  const url = DELETE_BOARD_URL(boardId);
  const client = getClient('DELETE');
  return apiCall(url, client, false);
};

////////
// LINKS
////////

const getLinks = (boardId) => {
  const url = LINKS_URL(boardId);
  const client = getClient('GET', null, null, false);
  return apiCall(url, client);
};

const insertLink = (boardId, linkUrl) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('url', linkUrl);

  const url = LINKS_URL(boardId);
  const client = getClient('PUT', headers, body);
  return apiCall(url, client);
};

const removeLink = (boardId, linkUrl) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('url', linkUrl);

  const url = LINKS_URL(boardId);
  const client = getClient('DELETE', headers, body);
  return apiCall(url, client);
};

////////
// USERS
////////

const getUser = () => {
  const client = getClient('GET');
  return apiCall(USER_URL, client);
};

const createUser = (firstName, lastName) => {
  var headers = new Headers();
  headers.append('Content-Type', 'application/x-www-form-urlencoded');
  var body = new URLSearchParams();
  body.append('firstName', firstName);
  body.append('lastName', lastName);

  const client = getClient('POST', headers, body);
  return apiCall(USER_URL, client);
};

//////////
// HELPERS
//////////

const apiCall = async (url, options, convertToJson = true) => {
  let data = await fetch(url, await options);
  const status = data.status;
  if (convertToJson) data = await data.json();
  return {status, data};
};

const getClient = async (method, header, body, needToken = true) => {
  const defaultHeaders = new Headers();
  defaultHeaders.append('Accept', 'application/json');
  defaultHeaders.append('Content-Type', 'application/json');

  const headers = header || defaultHeaders;
  if (needToken) {
    const token = await getToken();
    if (token) headers.append('Authorization', `Bearer ${token}`);
  }
  
  const client = {
    method,
    headers,
    body: body || null
  };
  return client;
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

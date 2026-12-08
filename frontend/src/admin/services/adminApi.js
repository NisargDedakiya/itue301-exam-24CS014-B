import {api} from '../../services/api';
export const adminApi=(path,options={})=>api(`/admin${path}`,options);

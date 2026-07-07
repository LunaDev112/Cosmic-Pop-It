import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AdminLoginInput, AdminLoginResult, ContactInput, ErrorResponse, HealthStatus, Order, OrderInput, Product, ProductInput, ProductUpdate, PromoCodeResult, PromoCodeValidateInput, Review, ReviewInput, SuccessResponse } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetReviewsUrl: () => string;
/**
 * @summary Get all reviews
 */
export declare const getReviews: (options?: RequestInit) => Promise<Review[]>;
export declare const getGetReviewsQueryKey: () => readonly ["/api/reviews"];
export declare const getGetReviewsQueryOptions: <TData = Awaited<ReturnType<typeof getReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getReviews>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetReviewsQueryResult = NonNullable<Awaited<ReturnType<typeof getReviews>>>;
export type GetReviewsQueryError = ErrorType<unknown>;
/**
 * @summary Get all reviews
 */
export declare function useGetReviews<TData = Awaited<ReturnType<typeof getReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateReviewUrl: () => string;
/**
 * @summary Submit a review
 */
export declare const createReview: (reviewInput: ReviewInput, options?: RequestInit) => Promise<Review>;
export declare const getCreateReviewMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<ReviewInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<ReviewInput>;
}, TContext>;
export type CreateReviewMutationResult = NonNullable<Awaited<ReturnType<typeof createReview>>>;
export type CreateReviewMutationBody = BodyType<ReviewInput>;
export type CreateReviewMutationError = ErrorType<ErrorResponse>;
/**
* @summary Submit a review
*/
export declare const useCreateReview: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<ReviewInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<ReviewInput>;
}, TContext>;
export declare const getCreateOrderUrl: () => string;
/**
 * @summary Create an order
 */
export declare const createOrder: (orderInput: OrderInput, options?: RequestInit) => Promise<Order>;
export declare const getCreateOrderMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<OrderInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<OrderInput>;
}, TContext>;
export type CreateOrderMutationResult = NonNullable<Awaited<ReturnType<typeof createOrder>>>;
export type CreateOrderMutationBody = BodyType<OrderInput>;
export type CreateOrderMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create an order
*/
export declare const useCreateOrder: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<OrderInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<OrderInput>;
}, TContext>;
export declare const getValidatePromoCodeUrl: () => string;
/**
 * @summary Validate a promo code
 */
export declare const validatePromoCode: (promoCodeValidateInput: PromoCodeValidateInput, options?: RequestInit) => Promise<PromoCodeResult>;
export declare const getValidatePromoCodeMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validatePromoCode>>, TError, {
        data: BodyType<PromoCodeValidateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof validatePromoCode>>, TError, {
    data: BodyType<PromoCodeValidateInput>;
}, TContext>;
export type ValidatePromoCodeMutationResult = NonNullable<Awaited<ReturnType<typeof validatePromoCode>>>;
export type ValidatePromoCodeMutationBody = BodyType<PromoCodeValidateInput>;
export type ValidatePromoCodeMutationError = ErrorType<ErrorResponse>;
/**
* @summary Validate a promo code
*/
export declare const useValidatePromoCode: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validatePromoCode>>, TError, {
        data: BodyType<PromoCodeValidateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof validatePromoCode>>, TError, {
    data: BodyType<PromoCodeValidateInput>;
}, TContext>;
export declare const getGetProductsUrl: () => string;
/**
 * @summary Get all active products
 */
export declare const getProducts: (options?: RequestInit) => Promise<Product[]>;
export declare const getGetProductsQueryKey: () => readonly ["/api/products"];
export declare const getGetProductsQueryOptions: <TData = Awaited<ReturnType<typeof getProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductsQueryResult = NonNullable<Awaited<ReturnType<typeof getProducts>>>;
export type GetProductsQueryError = ErrorType<unknown>;
/**
 * @summary Get all active products
 */
export declare function useGetProducts<TData = Awaited<ReturnType<typeof getProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminLoginUrl: () => string;
/**
 * @summary Admin login
 */
export declare const adminLogin: (adminLoginInput: AdminLoginInput, options?: RequestInit) => Promise<AdminLoginResult>;
export declare const getAdminLoginMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export type AdminLoginMutationResult = NonNullable<Awaited<ReturnType<typeof adminLogin>>>;
export type AdminLoginMutationBody = BodyType<AdminLoginInput>;
export type AdminLoginMutationError = ErrorType<ErrorResponse>;
/**
* @summary Admin login
*/
export declare const useAdminLogin: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export declare const getAdminGetProductsUrl: () => string;
/**
 * @summary Get all products (including inactive)
 */
export declare const adminGetProducts: (options?: RequestInit) => Promise<Product[]>;
export declare const getAdminGetProductsQueryKey: () => readonly ["/api/admin/products"];
export declare const getAdminGetProductsQueryOptions: <TData = Awaited<ReturnType<typeof adminGetProducts>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetProductsQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetProducts>>>;
export type AdminGetProductsQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get all products (including inactive)
 */
export declare function useAdminGetProducts<TData = Awaited<ReturnType<typeof adminGetProducts>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminCreateProductUrl: () => string;
/**
 * @summary Create a product
 */
export declare const adminCreateProduct: (productInput: ProductInput, options?: RequestInit) => Promise<Product>;
export declare const getAdminCreateProductMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export type AdminCreateProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminCreateProduct>>>;
export type AdminCreateProductMutationBody = BodyType<ProductInput>;
export type AdminCreateProductMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create a product
*/
export declare const useAdminCreateProduct: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export declare const getAdminUpdateProductUrl: (id: number) => string;
/**
 * @summary Update a product
 */
export declare const adminUpdateProduct: (id: number, productUpdate: ProductUpdate, options?: RequestInit) => Promise<Product>;
export declare const getAdminUpdateProductMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export type AdminUpdateProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdateProduct>>>;
export type AdminUpdateProductMutationBody = BodyType<ProductUpdate>;
export type AdminUpdateProductMutationError = ErrorType<ErrorResponse>;
/**
* @summary Update a product
*/
export declare const useAdminUpdateProduct: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export declare const getAdminDeleteProductUrl: (id: number) => string;
/**
 * @summary Delete a product
 */
export declare const adminDeleteProduct: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getAdminDeleteProductMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
    id: number;
}, TContext>;
export type AdminDeleteProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteProduct>>>;
export type AdminDeleteProductMutationError = ErrorType<ErrorResponse>;
/**
* @summary Delete a product
*/
export declare const useAdminDeleteProduct: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
    id: number;
}, TContext>;
export declare const getAdminGetOrdersUrl: () => string;
/**
 * @summary Get all orders
 */
export declare const adminGetOrders: (options?: RequestInit) => Promise<Order[]>;
export declare const getAdminGetOrdersQueryKey: () => readonly ["/api/admin/orders"];
export declare const getAdminGetOrdersQueryOptions: <TData = Awaited<ReturnType<typeof adminGetOrders>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetOrders>>>;
export type AdminGetOrdersQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get all orders
 */
export declare function useAdminGetOrders<TData = Awaited<ReturnType<typeof adminGetOrders>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendContactMessageUrl: () => string;
/**
 * @summary Send a contact message to the owner
 */
export declare const sendContactMessage: (contactInput: ContactInput, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getSendContactMessageMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendContactMessage>>, TError, {
        data: BodyType<ContactInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendContactMessage>>, TError, {
    data: BodyType<ContactInput>;
}, TContext>;
export type SendContactMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendContactMessage>>>;
export type SendContactMessageMutationBody = BodyType<ContactInput>;
export type SendContactMessageMutationError = ErrorType<ErrorResponse>;
/**
* @summary Send a contact message to the owner
*/
export declare const useSendContactMessage: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendContactMessage>>, TError, {
        data: BodyType<ContactInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendContactMessage>>, TError, {
    data: BodyType<ContactInput>;
}, TContext>;
export declare const getAdminDeleteReviewUrl: (id: number) => string;
/**
 * @summary Delete a review
 */
export declare const adminDeleteReview: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getAdminDeleteReviewMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteReview>>, TError, {
    id: number;
}, TContext>;
export type AdminDeleteReviewMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteReview>>>;
export type AdminDeleteReviewMutationError = ErrorType<ErrorResponse>;
/**
* @summary Delete a review
*/
export declare const useAdminDeleteReview: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteReview>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteReview>>, TError, {
    id: number;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map
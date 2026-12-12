import { MongoClient, type Db } from "mongodb";

// 개발 서버의 핫 리로드 때 연결이 계속 새로 만들어지지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경변수가 설정되지 않았습니다.");
  }
  if (!globalForMongo.mongoClientPromise) {
    const promise = new MongoClient(uri).connect();
    // 연결이 실패하면 캐시를 비워 다음 요청이 다시 연결을 시도하도록 합니다.
    promise.catch(() => {
      if (globalForMongo.mongoClientPromise === promise) {
        globalForMongo.mongoClientPromise = undefined;
      }
    });
    globalForMongo.mongoClientPromise = promise;
  }
  return globalForMongo.mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(process.env.MONGODB_DB ?? "linknamu");
}

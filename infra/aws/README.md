# Hướng Hạ Tầng AWS

Mục tiêu của thư mục này là giữ baseline hạ tầng cho MVP GoalWealth.

## Mapping hiện tại

- API public: API Gateway
- Xác thực: Cognito
- Compute: Lambda hoặc container service
- Agent orchestration: Bedrock + Step Functions
- Dữ liệu giao dịch: Aurora hoặc RDS
- Session memory: DynamoDB
- Raw files: S3
- Search hoặc retrieval: OpenSearch
- OCR: Textract
- Eventing và notifications: EventBridge + SNS hoặc SQS
- Observability: CloudWatch

## Việc nên thêm tiếp theo

1. Tạo sơ đồ deployment cụ thể cho môi trường `dev` và `demo`.
2. Chốt service nào chạy Lambda, service nào chạy container.
3. Định nghĩa IAM boundary tối thiểu quyền cho từng service.
4. Định nghĩa log retention và audit retention.
5. Định nghĩa backup hoặc recovery policy cho dữ liệu cốt lõi.

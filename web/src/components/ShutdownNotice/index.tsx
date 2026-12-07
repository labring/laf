import { useState } from "react";
import { CloseIcon, WarningIcon } from "@chakra-ui/icons";
import { Alert, AlertDescription, AlertTitle, Box, IconButton, Link } from "@chakra-ui/react";

const SHUTDOWN_NOTICE_ID = "laf-shutdown-2026-12-05-v1";

export default function ShutdownNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <Alert
      status="warning"
      variant="left-accent"
      className="mx-auto my-3 w-[calc(100%-2rem)] max-w-screen-xl"
      alignItems="flex-start"
      borderRadius="md"
      data-notice-id={SHUTDOWN_NOTICE_ID}
    >
      <WarningIcon boxSize="5" mt="1" mr="3" />
      <Box flex="1" pr="8">
        <AlertTitle>Laf 云开发服务下线通知</AlertTitle>
        <AlertDescription lineHeight="1.8">
          Laf 云开发已运营 4 年，感谢您的支持。自 2025 年起已停止新用户注册并仅维护存量应用。
          <br />
          Laf 云开发将于 2026 年 12 月 5 日 下线，请尽快导出备份数据。Sealos
          云开发服务继续运行：地址为{" "}
          <Link href="https://hzh.sealos.run/" isExternal textDecoration="underline">
            https://hzh.sealos.run/
          </Link>
          。
        </AlertDescription>
      </Box>
      <IconButton
        aria-label="关闭下线通知"
        icon={<CloseIcon />}
        size="sm"
        variant="ghost"
        onClick={() => setVisible(false)}
      />
    </Alert>
  );
}

<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

final class MediaProcessTest extends TestCase
{
    public function test_large_diagnostics_do_not_block_receiving_the_final_output_path(): void
    {
        require_once dirname(__DIR__, 2).'/includes/media_tools.php';
        $received = '';
        $result = mediaToolsRun(
            [PHP_BINARY, '-r', 'fwrite(STDERR, str_repeat("x", 131072)); echo "final.mp4";'],
            5,
            null,
            static function (string $chunk) use (&$received): void { $received .= $chunk; }
        );

        self::assertTrue($result['ok']);
        self::assertSame('final.mp4', $result['stdout']);
        self::assertSame(131072, strlen($result['stderr']));
        self::assertStringContainsString('final.mp4', $received);
    }
}
